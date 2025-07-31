import { useRef } from "react"
import { BasicInfoData } from "@/pages/user/BasicInfo"
import { Button } from "@/components/ui/button"
import { CameraIcon } from "lucide-react"
import { API_URL } from "@/constants/api"
type Props = {
  data: BasicInfoData
  setData: (data: BasicInfoData) => void
  onSave: () => void
  onCancel: () => void
  loading: boolean
}

const BasicInfoEdit = ({ data, setData, onSave, onCancel, loading }: Props) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const handleChange = (key: keyof BasicInfoData, value: string) => {
    setData({ ...data, [key]: value })
  }

  const handleFileClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setData({ ...data, avatar: file });
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm">
          Make sure this information matches your travel ID, like your passport or license.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="text-sm font-bold">First name</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={data.firstName}
              onChange={(e) => handleChange("firstName", e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-bold">Last name</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={data.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-bold">Mobile number</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={data.mobile}
              onChange={(e) => handleChange("mobile", e.target.value)}
            />
          </div>

          <div>
            <label className="text-sm font-bold">Date of birth</label>
              <input
                type="date"
                className="w-full border rounded px-3 py-2"
                value={data.dob}
                max={new Date().toISOString().split("T")[0]}
                onChange={(e) => handleChange("dob", e.target.value)}
              />
          </div>

          <div>
            <label className="text-sm font-bold">Gender</label>
            <div className="flex flex-col gap-2 mt-2">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={data.gender === "female"}
                  onChange={() => handleChange("gender", "female")}
                />
                Female
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={data.gender === "male"}
                  onChange={() => handleChange("gender", "male")}
                />
                Male
              </label>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="text-sm font-bold">Profile picture</p>

          <img
            src={
              data.avatar || data.avatar
                ? `${API_URL}${data.avatar || data.avatar}`
                : "/default-avatar.png"
            }
            alt="avatar"
            className="w-28 h-28 rounded-full border"
          />
          <Button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-root-primary-500 rounded"
            onClick={handleFileClick}
          >
            <span className="flex items-center gap-2">
              <CameraIcon className="w-4 h-4 align-middle" />
              Upload New Photo
            </span>
          </Button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>
      </div>

      <div className="flex justify-between gap-4 mt-6">
        <Button variant="outline" onClick={onCancel} className="w-1/2">
          Cancel
        </Button>
        <Button
          className="bg-root-primary-500 text-white w-1/2"
          onClick={onSave}
          disabled={loading}
        >
          Save
        </Button>
      </div>
    </div>
  )
}

export default BasicInfoEdit
