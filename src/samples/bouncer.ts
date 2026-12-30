import { BouncerClient, createServiceAuthBouncerTransport } from '@phonicfactory/bouncer-client';

export async function isFriend(ownerDid: string, memberDid: string, getToken: (method: string) => Promise<string>) {
  const bouncer = new BouncerClient({
    transport: createServiceAuthBouncerTransport({ baseUrl: 'https://bouncer.example.com', getToken }),
  });
  const { matched } = await bouncer.checkListMembership({
    ownerDid,
    memberDid,
    listKeys: ['myapp:friends'],
  });
  return matched;
}
