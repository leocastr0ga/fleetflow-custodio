import { useParams } from 'react-router'
import { InboxView } from '../../components/network/inbox'

export function CommunicationThreadPage() {
  const { id = 'acme-retail' } = useParams()
  return <InboxView threadId={id} />
}
