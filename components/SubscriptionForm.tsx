import { zodResolver } from "@hookform/resolvers/zod/src/index.js"
import { useForm } from "react-hook-form"
import z from "zod"

const formSchema = z.object({
  fullName: z.string().min(3, { message: "Name must be 3 char" }),
  email: z.string().email({ message: "Invalid email address" }),
})
const SubscriptionForm = () => {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
    },
  })
  const onSubmit = (values) => {
    console.log(values)
  }
  return (
    <div>
      <h1>Subscription form</h1>
    </div>
  )
}

export default SubscriptionForm
