import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { resetHeader } from "../features/headerSlice";
import { resetDetails } from "../features/detailSlice";

export default function Buttons() {
  const header = useSelector(state => state.header);
  const details = useSelector(state => state.detail);
  const dispatch = useDispatch();

  const handleSave = async () => {
  const payload = {
    header_table: {
      vr_no: Number(header.vr_no),
      vr_date: header.vr_date,
      ac_name: header.ac_name,
      ac_amt: Number(header.ac_amt),
      status: header.status
    },
    detail_table: details.map((d, index) => ({
      vr_no: Number(header.vr_no),
      sr_no: index + 1,
      item_code: d.item_code,
      item_name: d.item_name,
      description: d.description || "",
      qty: Number(d.qty),
      rate: Number(d.rate)
    }))
  };

  try {
    console.log("Sending payload:", payload);

    const res = await axios.post(
      "http://5.189.180.8:8010/header/multiple",
      JSON.stringify(payload),   
      {
        headers: {
          "Content-Type": "application/json" 
        }
      }
    );

    console.log("Save success:", res.data);
  } catch (err) {
    if (err.response) {
      console.error(" Backend error:", err.response.data);
    } else {
      console.error(" Network/Axios error:", err.message);
    }
  }
};

  return (
    <div className="flex gap-2 p-4">
      <button
        className="bg-yellow-500 px-2 py-1"
        onClick={() => {
          dispatch(resetHeader());
          dispatch(resetDetails());
        }}
      >
        New
      </button>
      <button
        className="bg-green-500 text-white px-2 py-1"
        onClick={handleSave}
      >
        Save
      </button>
      <button
        className="bg-blue-500 text-white px-2 py-1"
        onClick={() => window.print()}
      >
        Print
      </button>
    </div>
  );
}
