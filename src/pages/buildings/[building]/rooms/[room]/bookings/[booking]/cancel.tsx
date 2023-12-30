import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form } from 'formik';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAuth } from '@/acl/requireAuth';

export const getServerSideProps = requireAuth({
  redirect: '/signin',
});

const CancelRoomBooking = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery({ roomId }, { enabled: !!roomId });

  const roomBookingId = router.query.booking as string;

  const deleteRoomBookingMutation = api.room.booking.delete.useMutation({
    onSuccess: () => router.push(`/`),
    onError: () => {
      setErrorMessage('něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: {},
    onSubmit: () => deleteRoomBookingMutation.mutate({ roomBookingId }),
  });

  return (
    <Main
      appearance="highlight"
      title={`Zrušit rezervaci místnosti ${roomQuery.data?.name}`}
      isLoading={roomQuery.isFetching || formik.isSubmitting}
      error={roomQuery.failureReason?.data?.httpStatus}
    >
      <ContentSection appearance="form">
        <h1>Zrušit rezervaci místnosti {roomQuery.data?.name}</h1>

        <FormikProvider value={formik}>
          <Form>
            <ErrorMessage message={errorMessage} />

            <Button
              appearance="secondary"
              type="submit"
              loading={formik.isSubmitting}
            >
              Ano, zrušit
            </Button>

            <Button href={`/`}>Ne, ponechat</Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default CancelRoomBooking;
