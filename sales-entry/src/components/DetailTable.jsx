import { useSelector, useDispatch } from "react-redux";
import { addRow, updateRow, deleteRow } from "../features/detailSlice";
import { updateAmount } from "../features/headerSlice";

export default function DetailTable() {
  const details = useSelector(state => state.detail);
  const dispatch = useDispatch();

  const handleChange = (index, field, value) => {
    const row = { ...details[index], [field]: value };
    row.amount = (Number(row.qty) || 0) * (Number(row.rate) || 0);

    const newDetails = [...details];
    newDetails[index] = row;

    dispatch(updateRow({ index, data: row }));

    const total = newDetails.reduce((sum, d) => sum + (d.amount || 0), 0);
    dispatch(updateAmount(total));
  };

  return (
    <div className="p-4">
      <h2 className="font-bold mb-2">Detail</h2>
      <table className="w-full border">
        <thead className="bg-blue-200">
          <tr>
            <th>Sr No</th>
            <th>Item Code</th>
            <th>Item Name</th>
            <th>Description</th>
            <th>Qty</th>
            <th>Rate</th>
            <th>Amount</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {details.map((row, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>
                <input
                  value={row.item_code || ""}
                  onChange={(e) => handleChange(i, "item_code", e.target.value)}
                />
              </td>
              <td>
                <input
                  value={row.item_name || ""}
                  onChange={(e) => handleChange(i, "item_name", e.target.value)}
                />
              </td>
              <td>
                <input
                  value={row.description || ""}
                  onChange={(e) => handleChange(i, "description", e.target.value)}
                />
              </td>
              <td>
                <input
                  type="number"
                  value={row.qty || ""}
                  onChange={(e) => handleChange(i, "qty", Number(e.target.value))}
                />
              </td>
              <td>
                <input
                  type="number"
                  value={row.rate || ""}
                  onChange={(e) => handleChange(i, "rate", Number(e.target.value))}
                />
              </td>
              <td>{row.amount || 0}</td>
              <td>
                <button
                  className="text-red-500"
                  onClick={() => dispatch(deleteRow(i))}
                >
                  X
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        className="mt-2 bg-green-500 text-white px-2 py-1"
        onClick={() =>
          dispatch(
            addRow({
              item_code: "",
              item_name: "",
              description: "",
              qty: 0,
              rate: 0,
              amount: 0
            })
          )
        }
      >
        + Add Row
      </button>
    </div>
  );
}
