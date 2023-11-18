import { Button } from '@/components/Button';
import { useFormik, Form, FormikProvider } from 'formik';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAdmin } from '@/acl/requireAdmin';

export const getServerSideProps = requireAdmin({});

const DeleteRoom = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const buildingId = router.query.building as string;
  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery(
    { id: roomId },
    { enabled: !!roomId }
  );

  const deleteRoomMutation = api.room.delete.useMutation({
    onSuccess: () => router.push(`/buildings/${buildingId}`),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: {},
    onSubmit: () => deleteRoomMutation.mutate({ id: roomId }),
  });

  return (
    <Main
      appearance="highlight"
      title={`Odstranit místnost ${roomQuery?.data?.name || ''}`}
      error={roomQuery.failureReason?.data?.httpStatus}
      isLoading={roomQuery.isFetching || formik.isSubmitting}
    >
      <ContentSection appearance="form">
        <h1>Odstranit místnost {roomQuery?.data?.name}?</h1>

        <FormikProvider value={formik}>
          <Form>
            <ErrorMessage message={errorMessage} />

            <Button
              appearance="secondary"
              type="submit"
              loading={formik.isSubmitting}
            >
              Ano, odstranit
            </Button>

            <Button href={`/buildings/${buildingId}/rooms/${roomId}`}>
              Ne, ponechat
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default DeleteRoom;
