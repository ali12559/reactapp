
"use client"

import { useParams, useSearchParams } from 'next/navigation'
import React from 'react'

export default function page() {

    const { id } = useParams();
    const query = useSearchParams();
    const status = query.get("query")

  return (
    <div>
      {id}
      {status}
    </div>
  )
}
