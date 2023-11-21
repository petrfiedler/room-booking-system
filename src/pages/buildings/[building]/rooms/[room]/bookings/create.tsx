import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form } from 'formik';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { createBookRoomRequestSchema } from '@/validation';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAuth } from '@/acl/requireAuth';
import { DateTimeField } from '@/components/DateTimeField';
import { handleInputErrors } from '@/utils/handleInputErrors';
import { useSession } from 'next-auth/react';

export const getServerSideProps = requireAuth({
  redirect: '/signin',
});

const CreateBooking = () => {
  const { data: session } = useSession();
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const buildingId = router.query.building as string;
  const roomId = router.query.room as string;

  const roomQuery = api.room.get.useQuery({ id: roomId });

  const createRoomMutation = api.roomBooking.create.useMutation({
    onSuccess: (data) =>
      router.push(`/buildings/${buildingId}/rooms/${roomId}`),
    onError: () => {
      setErrorMessage('něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: {
      roomId: roomId,
      userId: session?.user?.id,
      dateFrom: new Date(),
      dateTo: new Date(),
    },
    validationSchema: toFormikValidationSchema(createBookRoomRequestSchema),
    validateOnMount: true,
    onSubmit: (values) => createRoomMutation.mutate(values),
  });

  return (
    <Main
      appearance="highlight"
      title="Vytvořit místnost"
      isLoading={roomQuery.isFetching || formik.isSubmitting}
      error={roomQuery.failureReason?.data?.httpStatus}
    >
      <ContentSection appearance="form">
        <h1>Rezervovat místnost {roomQuery.data?.name}</h1>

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
              Rezervovat
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default CreateBooking;
