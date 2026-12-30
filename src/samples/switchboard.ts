import { SwitchboardClient, createServiceAuthSwitchboardTransport } from '@phonicfactory/switchboard-client';

export async function whoIs(phone: string, getToken: (method: string) => Promise<string>) {
  const switchboard = new SwitchboardClient({
    transport: createServiceAuthSwitchboardTransport({ baseUrl: 'https://switchboard.example.com', getToken }),
  });
  const caller = await switchboard.resolveOffProtocol({ channel: 'phone', identifier: phone });
  return { account: caller.did, confidence: caller.confidence };
}
