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

const DeleteBuilding = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const [isFormSubmitting, setIsFormSubmitting] = useState(false);
  const router = useRouter();
  const buildingId = router.query.building as string;
  const buildingQuery = api.building.get.useQuery(
    { id: buildingId },
    { enabled: !!buildingId }
  );

  const deleteBuildingMutation = api.building.delete.useMutation();

  return (
    <Main
      appearance="highlight"
      title={`Odstranit budovu ${buildingQuery?.data?.name || ''}`}
      error={
        isFormSubmitting
          ? undefined
          : buildingQuery.failureReason?.data?.httpStatus ||
            (!buildingQuery.data &&
            buildingQuery.status !== 'loading' &&
            !isFormSubmitting
              ? 500
              : undefined)
      }
    >
      <ContentSection appearance="form">
        <h1>Odstranit budovu {buildingQuery?.data?.name}?</h1>

        <Formik
          initialValues={{}}
          onSubmit={() => {
            deleteBuildingMutation.mutate(
              { id: buildingId },
              {
                onSuccess: () => router.push(`/buildings/`),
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
                    router.push(`/buildings/${buildingId}`);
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

export default DeleteBuilding;
