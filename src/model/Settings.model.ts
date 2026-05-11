import mongoose, { model, Schema } from "mongoose";
interface ISettings {
  ownerId: string;
  businessName: string;
  suppportEmail: string;
  knowledge: string;
}

const settingsSchema = new Schema<ISettings>(
  {
    ownerId: {
      type: String,
      required: true,
      unique: true,
    },
    businessName: {
      type: String,
    },
    suppportEmail: {
      type: String,
    },
    knowledge: {
      type: String,
    },
  },
  { timestamps: true },
);
const Settings = mongoose.models.Settings || model("Settings", settingsSchema);
export default Settings;
