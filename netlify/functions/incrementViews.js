import mongoose from "mongoose";

let isConnected = false;
const MONGO_URI = process.env.MONGO_URI; // we'll use Netlify env vars

const viewSchema = new mongoose.Schema({
  MenuViews: { type: Number, default: 0 },
});

const View = mongoose.models.View || mongoose.model("View", viewSchema);

export async function handler() {
  try {
    if (!isConnected) {
      await mongoose.connect(MONGO_URI);
      isConnected = true;
    }

    let record = await View.findOne();
    if (!record) record = new View({ MenuViews: 1 });
    else record.MenuViews += 1;

    await record.save();

    return {
      statusCode: 200,
      body: JSON.stringify({ views: record.MenuViews }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: err.message }),
    };
  }
}
