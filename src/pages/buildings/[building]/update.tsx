import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form } from 'formik';
import { TextField } from '@/components/TextField';
import { toFormikValidate } from 'zod-formik-adapter';
import { updateBuildingSchema } from '@/validation';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { api } from '@/utils/api';
import { requireAdmin } from '@/acl/requireAdmin';
import { handleInputErrors } from '@/utils/handleInputErrors';

export const getServerSideProps = requireAdmin({});

const UpdateBuilding = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();

  const buildingId = router.query.building as string;
  const buildingQuery = api.building.get.useQuery(
    { buildingId },
    { enabled: !!buildingId }
  );

  const updateBuildingMutation = api.building.update.useMutation({
    onSuccess: (data) => router.push(`/buildings/${data.id}`),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: {
      buildingId,
      name: buildingQuery.data?.name ?? undefined,
    },
    validate: toFormikValidate(updateBuildingSchema),
    validateOnMount: true,
    onSubmit: (values) => updateBuildingMutation.mutate(values),
  });

  return (
    <Main
      appearance="highlight"
      title="Upravit budovu"
      isLoading={updateBuildingMutation.isLoading || buildingQuery.isFetching}
      error={buildingQuery.failureReason?.data?.httpStatus}
    >
      <ContentSection appearance="form">
        <h1>Upravit budovu {buildingQuery.data?.name}</h1>

        <FormikProvider value={formik}>
          <Form>
            <TextField type="text" name="name" label="Název budovy" />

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

export default UpdateBuilding;
