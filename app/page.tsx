import Subscriber from "@/components/Subscriber"
import SubscriptionForm from "@/components/SubscriptionForm"

export default function Page() {
  return (
    <div className="flex flex-col justify-around p-4 md:flex-row">
      <SubscriptionForm></SubscriptionForm>
      <Subscriber></Subscriber>
    </div>
  )
}
