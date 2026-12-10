import React from 'react';
import Layout from '@theme/Layout';
import useBaseUrl from '@docusaurus/useBaseUrl';

// Swagger UI runs in its own page (static/openapi/index.html) inside an iframe,
// so the site's Bootstrap and theme CSS cannot interfere with it.
export default function ApiReference() {
  const src = useBaseUrl('/openapi/index.html');
  return (
    <Layout
      title="REST API Reference"
      description="Interactive OpenAPI reference for the OpenDataDSL object, data and event REST services"
      noFooter>
      <iframe
        src={src}
        title="OpenDataDSL REST API reference"
        style={{
          display: 'block',
          width: '100%',
          height: 'calc(100vh - var(--ifm-navbar-height))',
          border: 0,
        }}
      />
    </Layout>
  );
}
