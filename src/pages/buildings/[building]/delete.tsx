import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form } from 'formik';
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
  const router = useRouter();
  const buildingId = router.query.building as string;
  const buildingQuery = api.building.get.useQuery(
    { id: buildingId },
    { enabled: !!buildingId }
  );

  const deleteBuildingMutation = api.building.delete.useMutation({
    onSuccess: () => router.push(`/buildings/`),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: {},
    onSubmit: () => deleteBuildingMutation.mutate({ id: buildingId }),
  });

  return (
    <Main
      appearance="highlight"
      title={`Odstranit budovu ${buildingQuery?.data?.name || ''}`}
      error={buildingQuery.failureReason?.data?.httpStatus}
      isLoading={buildingQuery.isFetching || formik.isSubmitting}
    >
      <ContentSection appearance="form">
        <h1>Odstranit budovu {buildingQuery?.data?.name}?</h1>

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

            <Button type="button" href={`/buildings/${buildingId}`}>
              Ne, ponechat
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default DeleteBuilding;
