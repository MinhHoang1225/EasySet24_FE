import * as React from "react"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"

import { Deal } from "@/types/deal"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage
} from "@/components/ui/form"

type Props = {
  initialData?: Partial<Deal>
  onSave: (data: Partial<Deal>) => void
  onCancel: () => void
}

const formSchema = z.object({
  deal_name: z.string().min(1, "Deal name is required"),
  start_date: z.date({ required_error: "Start date is required" }),
  end_date: z.date({ required_error: "End date is required" }),
  discount_rate_input: z.string().optional(),
  discount_rate: z.number().min(0).max(1).optional(),
  status: z.string().optional(),
})

export default function DealForm({ initialData, onSave, onCancel }: Props) {
  const today = new Date()

  const safeData = initialData || {}

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      deal_name: safeData.deal_name || "",
      start_date: safeData.start_date ? new Date(safeData.start_date) : today,
      end_date: safeData.end_date ? new Date(safeData.end_date) : today,
      discount_rate_input:
        safeData.discount_rate !== undefined
          ? (safeData.discount_rate * 100).toString()
          : "",
      discount_rate: safeData.discount_rate ?? undefined,
      status: safeData.start_date
        ? new Date(safeData.start_date) <= today
          ? "Ongoing"
          : "New"
        : "New",
    },
  })

  // Cập nhật status khi đổi start_date
  React.useEffect(() => {
    const start = form.watch("start_date")
    if (start) {
      const status = start <= today ? "Ongoing" : "New"
      form.setValue("status", status)
    }
  }, [form.watch("start_date")])

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    const discountValue = values.discount_rate ?? 0
    onSave({
      ...safeData,
      deal_name: values.deal_name,
      start_date: values.start_date.toISOString().split("T")[0],
      end_date: values.end_date.toISOString().split("T")[0],
      discount_rate: discountValue,
      status: values.status,
    })
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-4 p-4"
      >
        {/* Deal Name */}
        <FormField
          control={form.control}
          name="deal_name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Deal Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter deal name (50)" {...field} maxLength={50} className="text-sm"/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Status */}
        <FormItem>
          <FormLabel>Status</FormLabel>
          <FormControl>
            <Input
              readOnly
              value={form.watch("status") || ""}
              className={`bg-gray-50 text-sm
                ${form.watch("status") === "Ongoing" ? "text-blue-600" : ""}
                ${form.watch("status") === "New" ? "text-green-600" : ""}
                ${form.watch("status") === "Finished" ? "text-red-600" : ""}
              `}
            />
          </FormControl>
        </FormItem>

        {/* Start Date */}
        <FormField
          control={form.control}
          name="start_date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Start Date</FormLabel>
              <FormControl className="relative">
                <DatePicker
                  selected={field.value}
                  onChange={(date) => date && field.onChange(date)}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="dd/mm/yyyy"
                  minDate={today}
                  maxDate={form.watch("end_date") || undefined}
                  className="w-full border rounded px-[17px] py-2 text-sm"
                  dropdownMode="select"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* End Date */}
        <FormField
          control={form.control}
          name="end_date"
          render={({ field }) => (
            <FormItem>
              <FormLabel>End Date</FormLabel>
              <FormControl>
                <DatePicker
                  selected={field.value}
                  onChange={(date) => date && field.onChange(date)}
                  dateFormat="dd/MM/yyyy"
                  placeholderText="dd/mm/yyyy"
                  minDate={form.watch("start_date") || today}
                  className="w-full border rounded px-[17px] py-2 text-sm"
                  dropdownMode="select"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Discount */}
        <FormField
          control={form.control}
          name="discount_rate_input"
          render={({ field }) => (
            <FormItem className="col-span-2">
              <FormLabel>Discount (%)</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  type="text"
                  inputMode="decimal"
                  placeholder="Enter discount"
                  className="appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none px-3 py-2"
                  onChange={(e) => {
                    let cleaned = e.target.value.replace(/[^0-9.]/g, "")
                    const parts = cleaned.split(".")
                    if (parts.length > 2) {
                      cleaned = parts[0] + "." + parts.slice(1).join("")
                    }
                    let num = parseFloat(cleaned)
                    if (!isNaN(num) && num > 100) cleaned = "100"
                    form.setValue("discount_rate_input", cleaned)
                    form.setValue(
                      "discount_rate",
                      cleaned ? Math.round((parseFloat(cleaned) / 100) * 10000) / 10000 : undefined
                    )
                  }}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Buttons */}
        <div className="col-span-2 flex justify-end gap-2 mt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Form>
  )
}
