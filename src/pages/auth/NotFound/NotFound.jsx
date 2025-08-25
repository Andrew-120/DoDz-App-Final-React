import React from 'react'
import { Helmet } from 'react-helmet'

export default function NotFound() {
  return (
    <>
      <Helmet>
        <title>404 Not Found</title>
        <meta name="description" content="404 Not Found" />
      </Helmet>

      <section className="min-h-screen flex flex-col justify-center items-center bg-red-600">
        <h1 className="text-6xl font-bold text-white mb-4 dark:text-white">404</h1>
        <p className="text-2xl text-gray-800 font-semibold mb-8 dark:text-white">Page Not Found</p>
      </section>
      
    </>
  )
}
