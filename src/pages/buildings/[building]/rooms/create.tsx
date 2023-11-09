import { Button } from '@/components/Button';
import { Formik, FormikErrors } from 'formik';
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

export const getServerSideProps = requireAdmin({});

const CreateRoom = () => {
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const buildingId = router.query.building as string;

  const createRoomMutation = api.room.create.useMutation();

  const groupListQuery = api.group.list.useQuery({});
  const groupOptions = groupListQuery.data?.map((group) => ({
    id: group.id,
    name: group.name,
  }));

  const userListQuery = api.user.list.useQuery({});
  const userOptions = userListQuery.data?.map((user) => ({
    name: user.name || user.email || user.id,
    id: user.id,
  }));

  const handleInputErrors = (
    errors: FormikErrors<{
      name: string;
    }>
  ) => {
    if (errors?.name === 'Required') {
      setErrorMessage('Zadejte název místnosti');
    } else if (errors?.name) {
      setErrorMessage('Název místnosti je moc krátký');
    }
  };

  return (
    <Main appearance="highlight" title="Vytvořit místnost">
      <ContentSection appearance="form">
        <h1>Vytvořit místnost</h1>

        <Formik
          initialValues={{ name: '', isPublic: false, building: buildingId }}
          validationSchema={toFormikValidationSchema(createRoomSchema)}
          validateOnMount={true}
          onSubmit={(values, { setSubmitting }) =>
            createRoomMutation.mutate(values, {
              onSuccess: (data) =>
                router.push(`/buildings/${buildingId}/rooms/${data.id}`),
              onError: () => {
                setErrorMessage('Něco se pokazilo');
                setSubmitting(false);
              },
            })
          }
        >
          {({ handleSubmit, isSubmitting, isValid, errors, values }) => (
            <form onSubmit={handleSubmit}>
              <TextField type="text" name="name" label="Název místnosti" />
              <Select options={groupOptions} name="group" label="Skupina" />
              <Select options={userOptions} name="userId" label="Správce" />
              <Checkbox label="veřejná místnost" name="isPublic" />

              <ErrorMessage message={errorMessage} />

              <Button
                type="submit"
                loading={isSubmitting}
                disabled={!isValid}
                onClick={() => handleInputErrors(errors)}
              >
                Vytvořit
              </Button>
            </form>
          )}
        </Formik>
      </ContentSection>
    </Main>
  );
};

export default CreateRoom;
