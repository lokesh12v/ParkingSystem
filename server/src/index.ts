
import express, { Request, Response } from "express";
import { connectDB, getDB } from "./db";
import { Db, ObjectId } from "mongodb";
import { get } from "http";

const app = express();
const port = 5000;


let db: Db;

app.use(express.json());

// Get total count
app.get("/count", async (req, res) => {
  try {
    const totalFlats = await db.collection("Flats").countDocuments();
    const totalParkings = await db.collection("Parkings").countDocuments();
    const totalBlocks = await db.collection("Blocks").countDocuments();

    //  Send JSON response
    res.json({ totalFlats, totalParkings, totalBlocks });
  } catch (error) {
    console.error("Error fetching data:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// get all flats

app.get("/flats", async (req: Request, res: Response) => {
  try {
    const flats = await db.collection("Flats").aggregate([
      {
        $lookup: {
          from: "Blocks",
          localField: "Block_id", // field in Flats
          foreignField: "_id",    // field in Blocks
          as: "blockDetails"
        }
      },
      {
        $unwind: {
          path: "$blockDetails",
          preserveNullAndEmptyArrays: true
        }
      },
      {
        $project: {
          _id: 1,
          FlatNo: 1,
          FloorNo: 1,
          BlockName: "$blockDetails.BlockName"
        }
      }
    ]).toArray();

    res.json(flats);
  } catch (error) {
    console.error("Error fetching flats:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// get all parkings
app.get("/parkings", async (req: Request, res: Response) => {
  try {
    const parkings = await db.collection("Parkings").aggregate([
      // Join flats based on flatid
      {
        $lookup: {
          from: "Flats",
          localField: "flatid",
          foreignField: "_id",
          as: "flatDetails"
        }
      },

      { $unwind: { path: "$flatDetails", preserveNullAndEmptyArrays: true } },

      // Join slots based on parking _id
      {
        $lookup: {
          from: "Slots",
          localField: "_id",
          foreignField: "Parkingid",
          as: "slotList"
        }
      },

      // Final output
      {
        $project: {
          _id: 1,
          ParkingNo: 1,
          flatid: 1,
          "flatDetails.FlatNo": 1,
          "flatDetails.Block": 1,
          "flatDetails.FloorNo": 1,
          totalSlots: { $size: "$slotList" }  // COUNT OF SLOTS
        }
      }
    ]).toArray();

    res.json(parkings);
  } catch (error) {
    console.error("Error fetching parkings:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//get parkings of a flat

app.get("/flats/:flatid/parkings", async (req: Request, res: Response) => {
  try {
    const { flatid } = req.params;

    const result = await db.collection("Parkings").aggregate([
      // 1. Select only parkings of the flat
      { $match: { flatid } },

      // 2. Join with flat details
      {
        $lookup: {
          from: "Flats",
          localField: "flatid",
          foreignField: "_id",
          as: "flatDetails"
        }
      },
      { $unwind: { path: "$flatDetails", preserveNullAndEmptyArrays: true } },

      // 3. Join slot info and get only count
      {
        $lookup: {
          from: "Slots",
          localField: "_id",
          foreignField: "Parkingid",
          as: "slotList"
        }
      },

      // 4. Project only count
      {
        $project: {
          _id: 1,
          ParkingNo: 1,
          flatid: 1,

          flatDetails: {
            FlatNo: "$flatDetails.FlatNo",
            FloorNo: "$flatDetails.FloorNo",
            Block: "$flatDetails.Block"
          },

          totalSlots: { $size: "$slotList" }   // 👈 count only
        }
      }
    ]).toArray();

    res.json(result);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});


//get slots of a parking

app.get("/parkings/:parkingid/slots", async (req: Request, res: Response) => {
  try {
    const { parkingid } = req.params;


    const slots = await db.collection("Slots").aggregate([
      { $match: { Parkingid: parkingid } },

      {
        $lookup: {
          from: "Parkings",
          localField: "Parkingid",
          foreignField: "_id",
          as: "parkingData"
        }
      },

      { $unwind: "$parkingData" },

      {
        $project: {
          _id: 1,
          SlotName: 1,
          VehicleType: 1,
          VehicleNumber: 1,
          Parkingid: 1,
          ParkingNo: "$parkingData.ParkingNo"
        }
      }
    ]).toArray();

    res.json(slots);
  } catch (error) {
    console.error("Error fetching slots:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


//get all blocks

app.get("/blocks", async (req: Request, res: Response) => {
  try {
    const blocks = await db.collection("Blocks").aggregate([
      {
        $lookup: {
          from: "Flats",
          localField: "_id",      // Block _id
          foreignField: "Block_id", // Flat Block_id
          as: "flats"
        }
      },
      {
        $addFields: {
          TotalFlats: { $size: "$flats" } // count how many flats belong to this block
        }
      },
      {
        $project: {
          _id: 1,
          BlockName: 1,
          TotalFlats: 1
        }
      }
    ]).toArray();

    res.json(blocks);
  } catch (error) {
    console.error("Error fetching blocks:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

//get flats of a block

app.get("/blocks/:blockid/flats", async (req: Request, res: Response) => {
  try {
    const { blockid } = req.params;

    const flats = await db.collection("Flats").aggregate([
      { $match: { Block_id: blockid } },
      {
        $lookup: {
          from: "Blocks",
          localField: "Block_id",
          foreignField: "_id",
          as: "blockDetails"
        }
      },
      { $unwind: "$blockDetails" },
      {
        $project: {
          FlatNo: 1,
          FloorNo: 1,
          BlockName: "$blockDetails.BlockName"
        }
      }
    ]).toArray();

    res.json(flats);
  } catch (error) {
    console.error("Error fetching flats:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});


//post slot via parking id and i want to show the output in console it generate uuid automatically




app.listen(port, async () => {
  db = await connectDB(); // assign the database connection here
  console.log(`Server running at http://localhost:${port}`);
});



