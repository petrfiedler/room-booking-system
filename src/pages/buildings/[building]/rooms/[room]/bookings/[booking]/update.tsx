import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form } from 'formik';
import { toFormikValidate } from 'zod-formik-adapter';
import { updateRoomBookingRequestSchema } from '@/validation';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAuth } from '@/acl/requireAuth';
import { DateTimeField } from '@/components/DateTimeField';
import { handleInputErrors } from '@/utils/handleInputErrors';
import { DateTime } from 'luxon';

export const getServerSideProps = requireAuth({
  redirect: '/signin',
});

const UpdateRoomBooking = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const buildingId = router.query.building as string;

  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: !!roomId });

  const roomBookingId = router.query.booking as string;
  const roomBookingQuery = api.room.booking.get.useQuery(
    { roomBookingId },
    { enabled: !!roomBookingId }
  );

  const refinedValidationSchema = updateRoomBookingRequestSchema.superRefine(
    ({ dateFrom, dateTo }, ctx) => {
      dateFrom = dateFrom as Date;
      dateTo = dateTo as Date;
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

  const updateRoomBookingMutation = api.room.booking.update.useMutation({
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
      roomBookingId: roomBookingId,
      dateFrom: roomBookingQuery.data?.bookFrom,
      dateTo: roomBookingQuery.data?.bookTo,
    },
    validate: toFormikValidate(refinedValidationSchema),
    validateOnMount: true,
    enableReinitialize: true,
    onSubmit: (values) => updateRoomBookingMutation.mutate(values),
  });

  return (
    <Main
      appearance="highlight"
      title={`Upravit rezervaci místnosti ${roomQuery.data?.name}`}
      isLoading={roomQuery.isFetching || formik.isSubmitting}
      error={roomQuery.failureReason?.data?.httpStatus}
    >
      <ContentSection appearance="form">
        <h1>Upravit rezervaci místnosti {roomQuery.data?.name}</h1>

        <FormikProvider value={formik}>
          <Form>
            <DateTimeField name="dateFrom" label="Od" />
            <DateTimeField name="dateTo" label="Do" />

            <ErrorMessage message={errorMessage} />

            <Button
              type="submit"
              loading={formik.isSubmitting}
              disabled={!formik.isValid}
              onClick={() => handleInputErrors(formik.errors, setErrorMessage)}
            >
              Upravit
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default UpdateRoomBooking;
