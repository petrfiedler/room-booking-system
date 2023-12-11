import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form } from 'formik';
import { toFormikValidate } from 'zod-formik-adapter';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAuth } from '@/acl/requireAuth';
import { handleInputErrors } from '@/utils/handleInputErrors';
import { Select } from '@/components/Select';
import { z } from 'zod';

export const getServerSideProps = requireAuth({
  redirect: '/signin',
});

const AddRoomBookingVisitor = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const roomId = router.query.room as string;
  const buildingId = router.query.building as string;
  const roomBookingId = router.query.booking as string;

  const roomBookingQuery = api.room.booking.get.useQuery(
    { roomBookingId },
    { enabled: !!roomBookingId }
  );

  const userListQuery = api.user.list.useQuery({});
  const userOptions = userListQuery.data?.map((user) => ({
    value: user.id,
    label: user.name || user.email || user.id,
  }));

  const updateRoomBookingMutation = api.room.booking.update.useMutation({
    onSuccess: () =>
      router.push(
        `/buildings/${buildingId}/rooms/${roomId}/bookings/${roomBookingId}/visitors`
      ),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const validationSchema = z.object({
    userId: z.string().min(1),
  });

  const formik = useFormik({
    initialValues: { userId: '' },
    validate: toFormikValidate(validationSchema),
    validateOnMount: true,
    onSubmit: (values) =>
      updateRoomBookingMutation.mutate({
        roomBookingId,
        visitors: [
          ...(roomBookingQuery.data?.roomBookingVisitors.map(
            (visitor) => visitor.user.id
          ) ?? []),
          values.userId,
        ],
      }),
  });

  return (
    <Main
      appearance="highlight"
      title="Přidat návštěvníka"
      isLoading={formik.isSubmitting}
    >
      <ContentSection appearance="form">
        <h1>Přidat návštěvníka</h1>

        <FormikProvider value={formik}>
          <Form>
            <Select options={userOptions} name="userId" label="Uživatel" />

            <ErrorMessage message={errorMessage} />

            <Button
              type="submit"
              loading={formik.isSubmitting}
              disabled={!formik.isValid}
              onClick={() => handleInputErrors(formik.errors, setErrorMessage)}
            >
              Přidat
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default AddRoomBookingVisitor;
