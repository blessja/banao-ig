"use server"

import { cookies } from 'next/headers';

export async function getToken(): Promise<string | null> {

  const cookieStore = cookies();

  const token: any = cookieStore.get('authToken');

  return token && token.value ? token.value : null;

}

