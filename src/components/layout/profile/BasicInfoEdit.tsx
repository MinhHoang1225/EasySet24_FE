import { useRef, useState, useEffect } from "react"
import { BasicInfoData } from "@/pages/user/BasicInfo"
import { Button } from "@/components/ui/button"
import { CameraIcon } from "lucide-react"
import { API_URL } from "@/constants/api"
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import dayjs from "dayjs"

type Props = {
  data: BasicInfoData
  setData: (data: BasicInfoData) => void
  onSave: () => void
  onCancel: () => void
  loading: boolean
}

const BasicInfoEdit = ({ data, setData, onSave, onCancel, loading }: Props) => {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [previewAvatar, setPreviewAvatar] = useState<string | null>(null)

  const selectedDob = data.dob ? dayjs(data.dob, "YYYY-MM-DD").toDate() : null

  const handleChange = (key: keyof BasicInfoData, value: string) => {
    setData({ ...data, [key]: value })
  }

  const handleDateChange = (date: Date | null) => {
    if (date) {
      const formatted = dayjs(date).format("YYYY-MM-DD")
      handleChange("dob", formatted)
    } else {
      handleChange("dob", "")
    }
  }

  const handleFileClick = () => {
    fileInputRef.current?.click()
  }

  useEffect(() => {
    return () => {
      if (previewAvatar) {
        URL.revokeObjectURL(previewAvatar)
      }
    }
  }, [previewAvatar])

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*$/.test(value)) {
      handleChange("mobile", value);
    }
  };

const handleMobileBlur = () => {
  if (data.mobile.length > 0 && data.mobile.length < 11) {
    alert("Mobile number must be at least 11 digits");
  }
};

const handleMobilePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
  const paste = e.clipboardData.getData("text");
  if (!/^\d+$/.test(paste)) {
    e.preventDefault();
  }
};
const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const allowedTypes = ["image/jpeg", "image/png"];
  if (!allowedTypes.includes(file.type)) {
    alert("Chỉ chấp nhận ảnh JPG hoặc PNG!");
    e.target.value = "";
    return;
  }
  const maxSize = 2 * 1024 * 1024;
  if (file.size > maxSize) {
    alert("Kích thước ảnh tối đa 2MB!");
    e.target.value = "";
    return;
  }
  setData({ ...data, avatar: file });
  setPreviewAvatar(URL.createObjectURL(file));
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
              maxLength={10}
            />
          </div>

          <div>
            <label className="text-sm font-bold">Last name</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={data.lastName}
              onChange={(e) => handleChange("lastName", e.target.value)}
              maxLength={10}
            />
          </div>

          <div>
            <label className="text-sm font-bold">Mobile number</label>
            <input
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              className="w-full border rounded px-3 py-2"
              value={data.mobile}
              onChange={handleMobileChange}
              onBlur={handleMobileBlur}
              onPaste={handleMobilePaste}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-bold">Date of birth</label>
            <DatePicker
              selected={selectedDob}
              onChange={handleDateChange}
              dateFormat="dd/MM/yyyy"
              placeholderText="dd/mm/yyyy"
              className="w-full border rounded px-3 py-2"
              maxDate={new Date()}
              dropdownMode="select"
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
              previewAvatar
                ? previewAvatar
                : typeof data.avatar === "string"
                ? `${API_URL}${data.avatar}`
                : "/default-avatar.png"
            }
            alt="avatar"
            className="w-28 h-28 rounded-full border object-cover"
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
            accept=".png,.jpg"
            className="hidden"
            onChange={handleAvatarUpload}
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
