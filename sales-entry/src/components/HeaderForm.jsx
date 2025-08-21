import { useSelector, useDispatch } from "react-redux";
import { setHeader } from "../features/headerSlice";

export default function HeaderForm() {
  const header = useSelector(state => state.header);
  const dispatch = useDispatch();

  return (
    <div className="p-4 border-b bg-yellow-200">
      <h2 className="font-bold mb-2">Header</h2>
      <div className="grid grid-cols-4 gap-4">
        <input type="text" placeholder="Vr No"
          value={header.vr_no}
          onChange={(e) => dispatch(setHeader({ vr_no: e.target.value }))} />
        
        <input type="date"
          value={header.vr_date}
          onChange={(e) => dispatch(setHeader({ vr_date: e.target.value }))} />

        <input type="text" placeholder="Status"
          value={header.status}
          onChange={(e) => dispatch(setHeader({ status: e.target.value }))} />

        <input type="text" placeholder="Ac Name"
          value={header.ac_name}
          onChange={(e) => dispatch(setHeader({ ac_name: e.target.value }))} />
        
        <input type="number" placeholder="Ac Amt" readOnly value={header.ac_amt} />
      </div>
    </div>
  );
}
