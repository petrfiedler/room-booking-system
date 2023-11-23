import { appRouter } from '@/server/api/root';
import { GetStaticProps, InferGetStaticPropsType } from 'next';
import { createSwaggerSpec } from 'next-swagger-doc';
import dynamic from 'next/dynamic';
import 'swagger-ui-react/swagger-ui.css';
import { generateOpenApiDocument } from 'trpc-openapi';

const SwaggerUI = dynamic<{
  spec: any;
}>(import('swagger-ui-react'), { ssr: false });

function ApiDoc({ spec }: InferGetStaticPropsType<typeof getStaticProps>) {
  return <SwaggerUI spec={spec} />;
}

export const getStaticProps: GetStaticProps = async () => {
  const doc = generateOpenApiDocument(appRouter, {
    title: 'Tornado',
    version: '1',
    baseUrl: 'http://localhost:3000/api',
  });

  return {
    props: {
      spec: createSwaggerSpec({
        apiFolder: 'src/pages/api',
        definition: doc as any,
      }),
    },
  };
};

export default ApiDoc;
