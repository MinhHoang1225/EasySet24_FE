import { BasicInfoData } from "@/pages/user/BasicInfo"

type Props = {
  data: BasicInfoData
  onEdit: () => void
}

const BasicInfoView = ({ data, onEdit }: Props) => {
  const formatDate = (isoDate: string) => {
    if (!isoDate) return ""
    const date = new Date(isoDate)
    const day = String(date.getDate()).padStart(2, "0")
    const month = String(date.getMonth() + 1).padStart(2, "0")
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm ">
            Make sure this information matches your travel ID, like your passport or license.
          </p>
        </div>
        <button
          onClick={onEdit}
          className="text-root-primary-500 text-sm font-medium hover:underline"
        >
          Edit
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <p className="text-l font-bold">Full Name</p>
          <p className="text-base font-medium text-root-gray-600">
            {data.firstName} {data.lastName}
          </p>
        </div>
        <div>
          <p className="text-l font-bold">Date of Birth</p>
          <p className="text-base font-medium text-root-gray-600">
            {formatDate(data.dob)}
          </p>
        </div>
        <div>
          <p className="text-l font-bold">Gender</p>
          <p className="text-base font-medium text-root-gray-600">{data.gender}</p>
        </div>
      </div>

      <div className="pt-6 border-t border-root-gray-200">
        <h3 className="text-xl font-bold">Contact</h3>
        <p className="text-sm  mt-1">
          Receive account activity alerts and trip updates by sharing this information.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
          <div>
            <p className="text-l font-bold">Mobile Number</p>
            <p className="text-base font-medium text-root-gray-600">{data.mobile}</p>
          </div>
          <div>
            <p className="text-l font-bold">Email</p>
            <p className="text-base font-medium text-root-gray-600" title={data?.email}>
              {data.email.length > 35 ? data.email.slice(0, 35) + "..." : data.email}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BasicInfoView
