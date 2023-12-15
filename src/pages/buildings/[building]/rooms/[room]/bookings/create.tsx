import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form } from 'formik';
import { toFormikValidate } from 'zod-formik-adapter';
import { createRoomBookingRequestSchema } from '@/validation';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState, useRef } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAuth } from '@/acl/requireAuth';
import { DateTimeField } from '@/components/DateTimeField';
import { handleInputErrors } from '@/utils/handleInputErrors';
import { useSession } from 'next-auth/react';
import { DateTime } from 'luxon';
import { Select } from '@/components/Select';

export const getServerSideProps = requireAuth({
  redirect: '/signin',
});

const CreateRoomBooking = () => {
  const { data: session, status: sessionStatus } = useSession();
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const buildingId = router.query.building as string;
  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery({ roomId });

  const initialDateFrom = useRef(DateTime.now().plus({ hours: 1 }).toJSDate());
  const initialDateTo = useRef(DateTime.now().plus({ hours: 2 }).toJSDate());

  const groupId = roomQuery.data?.groupId as string;
  const groupQuery = api.group.get.useQuery({ groupId }, { enabled: false });

  const isUserRoomAdministrator = roomQuery.data?.users.some(
    (user) => user.userId === session?.user.id && user.isAdministrator
  );

  const isUserGroupAdministrator = groupQuery.data?.users.some(
    (user) => user.userId === session?.user.id && user.isAdministrator
  );

  const canBookForOtherUsers =
    isUserRoomAdministrator ||
    isUserGroupAdministrator ||
    session?.user.isAdministrator;

  const userListQuery = api.user.list.useQuery(
    {},
    { enabled: canBookForOtherUsers }
  );

  const userOptions = userListQuery.data?.map((user) => ({
    value: user.id,
    label: user.name || user.email || user.id,
  }));

  const refinedValidationSchema = createRoomBookingRequestSchema.superRefine(
    ({ dateFrom, dateTo }, ctx) => {
      if (dateFrom >= dateTo) {
        ctx.addIssue({
          code: 'custom',
          message: 'End date must be after start date',
          path: ['dateTo'],
        });
      }

      if (dateFrom < DateTime.now().toJSDate()) {
        ctx.addIssue({
          code: 'custom',
          message: 'Start date must not be in the past',
          path: ['dateFrom'],
        });
      }
    }
  );

  const createRoomBookingMutation = api.room.booking.create.useMutation({
    onSuccess: () => router.push(`/buildings/${buildingId}/rooms/${roomId}`),
    onError: (e) => {
      if (e.data?.httpStatus === 400) {
        setErrorMessage('místnost je v daném čase již zabraná');
      } else {
        setErrorMessage('něco se pokazilo');
      }
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: {
      roomId: roomId,
      userId: session!.user.id,
      dateFrom: initialDateFrom.current,
      dateTo: initialDateTo.current,
    },
    validate: toFormikValidate(refinedValidationSchema),
    validateOnMount: true,
    enableReinitialize: true,
    onSubmit: (values) => createRoomBookingMutation.mutate(values),
  });

  return (
    <Main
      appearance="highlight"
      title={`Rezervovat místnost ${roomQuery.data?.name}`}
      isLoading={
        roomQuery.isFetching ||
        formik.isSubmitting ||
        sessionStatus === 'loading'
      }
      error={roomQuery.failureReason?.data?.httpStatus}
    >
      <ContentSection appearance="form">
        <h1>Rezervovat místnost {roomQuery.data?.name}</h1>

        <FormikProvider value={formik}>
          <Form>
            <DateTimeField name="dateFrom" label="Od" />
            <DateTimeField name="dateTo" label="Do" />
            {canBookForOtherUsers && (
              <Select
                options={userOptions}
                name="userId"
                label="Pro uživatele"
              />
            )}

            <ErrorMessage message={errorMessage} />

            <Button
              type="submit"
              loading={formik.isSubmitting}
              disabled={!formik.isValid}
              onClick={() => handleInputErrors(formik.errors, setErrorMessage)}
            >
              Rezervovat
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default CreateRoomBooking;
