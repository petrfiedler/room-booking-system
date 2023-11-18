import { Button } from '@/components/Button';
import { FormikProvider, useFormik, Form } from 'formik';
import { TextField } from '@/components/TextField';
import { toFormikValidate } from 'zod-formik-adapter';
import { updateRoomSchema } from '@/validation';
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

const UpdateRoom = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const roomId = router.query.room as string;

  const roomQuery = api.room.get.useQuery({ id: roomId });

  const groupListQuery = api.group.list.useQuery({});
  const groupOptions = groupListQuery.data?.map((group) => ({
    id: group.id,
    name: group.name,
  }));

  const buildingListQuery = api.building.list.useQuery({});
  const buildingOptions = buildingListQuery.data?.map((building) => ({
    id: building.id,
    name: building.name,
  }));

  const updateRoomMutation = api.room.update.useMutation({
    onSuccess: (data) =>
      router.push(`/buildings/${data.buildingId}/rooms/${data.id}`),
    onError: () => {
      setErrorMessage('Něco se pokazilo');
      formik.setSubmitting(false);
    },
  });

  const formik = useFormik({
    initialValues: {
      id: roomId,
      name: roomQuery.data?.name ?? undefined,
      isPublic: roomQuery.data?.isPublic ?? false,
      building: roomQuery.data?.buildingId
        ? { id: roomQuery.data.buildingId }
        : undefined,
      group: roomQuery.data?.group?.id
        ? { id: roomQuery.data.group.id }
        : undefined,
    },
    validate: toFormikValidate(updateRoomSchema),
    validateOnMount: true,
    onSubmit: (values) =>
      updateRoomMutation.mutate({
        ...values,
        group: values.group?.id ? { id: values.group.id } : null,
        building: values.building?.id ? { id: values.building.id } : undefined,
      }),
  });

  return (
    <Main
      appearance="highlight"
      title="Upravit místnost"
      isLoading={groupListQuery.isFetching || formik.isSubmitting}
      error={
        groupListQuery.failureReason?.data?.httpStatus ||
        roomQuery.failureReason?.data?.httpStatus
      }
    >
      <ContentSection appearance="form">
        <h1>Upravit místnost {roomQuery.data?.name}</h1>

        <FormikProvider value={formik}>
          <Form>
            <TextField type="text" name="name" label="Název místnosti" />
            <Select options={groupOptions} name="group.id" label="Skupina" />
            <Select
              options={buildingOptions}
              name="building.id"
              label="Budova"
            />
            <Checkbox label="veřejná místnost" name="isPublic" />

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

export default UpdateRoom;
