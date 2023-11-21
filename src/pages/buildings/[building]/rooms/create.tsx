import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form, FormikErrors } from 'formik';
import { TextField } from '@/components/TextField';
import { toFormikValidationSchema } from 'zod-formik-adapter';
import { createRoomSchema } from '@/validation';
import { ContentSection } from '@/components/ContentSection';
import { Main } from '@/components/Main';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useState } from 'react';
import { useRouter } from 'next/router';
import { Checkbox } from '@/components/Checkbox';
import { api } from '@/utils/api';
import { requireAdmin } from '@/acl/requireAdmin';
import { Select } from '@/components/Select';
import { handleInputErrors } from '@/utils/handleInputErrors';

export const getServerSideProps = requireAdmin({});

const CreateRoom = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const buildingId = router.query.building as string;

  const groupListQuery = api.group.list.useQuery({});
  const groupOptions = groupListQuery.data?.map((group) => ({
    value: group.id,
    label: group.name,
  }));

  const userListQuery = api.user.list.useQuery({});
  const userOptions = userListQuery.data?.map((user) => ({
    value: user.id,
    label: user.name || user.email || user.id,
  }));

  const createRoomMutation = api.room.create.useMutation({
    onSuccess: (data) =>
      router.push(`/buildings/${buildingId}/rooms/${data.id}`),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: { name: '', isPublic: false, building: buildingId },
    validationSchema: toFormikValidationSchema(createRoomSchema),
    validateOnMount: true,
    onSubmit: (values) => createRoomMutation.mutate(values),
  });

  return (
    <Main
      appearance="highlight"
      title="Vytvořit místnost"
      isLoading={
        groupListQuery.isFetching ||
        userListQuery.isFetching ||
        formik.isSubmitting
      }
      error={
        groupListQuery.failureReason?.data?.httpStatus ||
        userListQuery.failureReason?.data?.httpStatus
      }
    >
      <ContentSection appearance="form">
        <h1>Vytvořit místnost</h1>

        <FormikProvider value={formik}>
          <Form>
            <TextField type="text" name="name" label="Název místnosti" />
            <Select options={groupOptions} name="group" label="Skupina" />
            <Select options={userOptions} name="userId" label="Správce" />
            <Checkbox label="veřejná místnost" name="isPublic" />

            <ErrorMessage message={errorMessage} />

            <Button
              type="submit"
              loading={formik.isSubmitting}
              disabled={!formik.isValid}
              onClick={() => handleInputErrors(formik.errors, setErrorMessage)}
            >
              Vytvořit
            </Button>
          </Form>
        </FormikProvider>
      </ContentSection>
    </Main>
  );
};

export default CreateRoom;
