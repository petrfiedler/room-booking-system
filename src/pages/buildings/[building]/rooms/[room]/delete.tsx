import { Button } from '@/components/Button';
import { Formik } from 'formik';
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
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const router = useRouter();
  const buildingId = router.query.building as string;
  const roomId = router.query.room as string;
  const roomQuery = api.room.get.useQuery(
    { id: roomId },
    { enabled: !!roomId }
  );

  const deleteRoomMutation = api.room.delete.useMutation();

  return (
    <Main
      appearance="highlight"
      title={`Odstranit místnost ${roomQuery?.data?.name || ''}`}
      error={
        isFormSubmitting
          ? undefined
          : roomQuery.failureReason?.data?.httpStatus ||
            (!roomQuery.data &&
            roomQuery.status !== 'loading' &&
            !isFormSubmitting
              ? 500
              : undefined)
      }
    >
      <ContentSection appearance="form">
        <h1>Odstranit místnost {roomQuery?.data?.name}?</h1>

        <Formik
          initialValues={{}}
          onSubmit={() => {
            deleteRoomMutation.mutate(
              { id: roomId },
              {
                onSuccess: () => router.push(`/buildings/${buildingId}`),
                onError: () => {
                  setErrorMessage('Něco se pokazilo');
                },
              }
            );
          }}
        >
          {({ handleSubmit, isSubmitting }) => {
            setIsFormSubmitting(isSubmitting);
            return (
              <form onSubmit={handleSubmit}>
                <ErrorMessage message={errorMessage} />

                <Button
                  appearance="secondary"
                  type="submit"
                  loading={isSubmitting}
                >
                  Ano, odstranit
                </Button>

                <Button
                  type="button"
                  onClick={() => {
                    router.push(`/buildings/${buildingId}/rooms/${roomId}`);
                  }}
                >
                  Ne, ponechat
                </Button>
              </form>
            );
          }}
        </Formik>
      </ContentSection>
    </Main>
  );
};

export default DeleteRoom;
