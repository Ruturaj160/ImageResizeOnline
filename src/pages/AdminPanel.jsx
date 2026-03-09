import { useState } from "react";
import { ArrowLeft, Trash2, Edit2, Plus } from "lucide-react";

export default function AdminPanel({ companies, loading, onCompaniesUpdate, onBack }) {
  const [editingId, setEditingId] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    width: "",
    height: "",
    maxFileSize: "",
    outputFormat: "jpg",
  });

  const openDialog = (company = null) => {
    if (company) {
      setEditingId(company._id);
      setFormData({
        name: company.name,
        width: company.width,
        height: company.height,
        maxFileSize: company.maxFileSize / 1024, // convert bytes to KB
        outputFormat: company.outputFormat,
      });
    } else {
      setEditingId(null);
      setFormData({
        name: "",
        width: "",
        height: "",
        maxFileSize: "",
        outputFormat: "jpg",
      });
    }

    setIsOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

    const url = editingId
      ? `${apiUrl}/api/companies/${editingId}`
      : `${apiUrl}/api/companies`;

    const method = editingId ? "PUT" : "POST";

    const payload = {
      ...formData,
      maxFileSize: formData.maxFileSize * 1024, // convert KB → bytes
    };

    await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setIsOpen(false);
    onCompaniesUpdate();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this company?")) return;

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";

    await fetch(`${apiUrl}/api/companies/${id}`, {
      method: "DELETE",
    });

    onCompaniesUpdate();
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">

          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-600 hover:text-black"
            >
              <ArrowLeft size={18} />
              Back
            </button>

            <div>
              <h1 className="text-xl font-semibold">Admin Dashboard</h1>
              <p className="text-sm text-gray-500">
                Manage image compliance standards
              </p>
            </div>
          </div>

          <button
            onClick={() => openDialog()}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <Plus size={16} />
            Add Company
          </button>

        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto p-6">

        <div className="bg-white rounded-xl shadow-sm overflow-hidden">

          {/* Loading */}
          {loading && (
            <div className="p-10 flex justify-center">
              <div className="animate-spin h-8 w-8 border-4 border-blue-500 border-t-transparent rounded-full"></div>
            </div>
          )}

          {/* Table */}
          {!loading && (
            <table className="w-full text-sm">

              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="text-left px-6 py-4">Company</th>
                  <th className="text-left px-6 py-4">Dimensions</th>
                  <th className="text-left px-6 py-4">Format</th>
                  <th className="text-left px-6 py-4">Max Size</th>
                  <th className="text-left px-6 py-4">Actions</th>
                </tr>
              </thead>

              <tbody>

                {companies.map((company) => (
                  <tr key={company._id} className="border-t hover:bg-gray-50">

                    <td className="px-6 py-4 font-medium">
                      {company.name}
                    </td>

                    <td className="px-6 py-4">
                      {company.width} × {company.height}px
                    </td>

                    <td className="px-6 py-4">
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-md text-xs uppercase">
                        {company.outputFormat}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      {(company.maxFileSize / 1024).toFixed(0)} KB
                    </td>

                    <td className="px-6 py-4 flex gap-3">

                      <button
                        onClick={() => openDialog(company)}
                        className="p-2 rounded-md hover:bg-gray-100"
                      >
                        <Edit2 size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(company._id)}
                        className="p-2 rounded-md hover:bg-red-100 text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>

                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          )}

        </div>

      </div>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-6 rounded-xl shadow-lg w-[420px]">

            <h2 className="text-lg font-semibold mb-4">
              {editingId ? "Edit Company" : "Add Company"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                placeholder="Company Name"
                className="w-full border rounded-md px-3 py-2"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                required
              />

              <div className="grid grid-cols-2 gap-3">

                <input
                  type="number"
                  placeholder="Width (px)"
                  className="border rounded-md px-3 py-2"
                  value={formData.width}
                  onChange={(e) =>
                    setFormData({ ...formData, width: e.target.value })
                  }
                  required
                />

                <input
                  type="number"
                  placeholder="Height (px)"
                  className="border rounded-md px-3 py-2"
                  value={formData.height}
                  onChange={(e) =>
                    setFormData({ ...formData, height: e.target.value })
                  }
                  required
                />

              </div>

              <div>
                <input
                  type="number"
                  placeholder="Max File Size (KB)"
                  className="w-full border rounded-md px-3 py-2"
                  value={formData.maxFileSize}
                  onChange={(e) =>
                    setFormData({ ...formData, maxFileSize: e.target.value })
                  }
                  required
                />

                <p className="text-xs text-gray-500 mt-1">
                 
                </p>
              </div>

              <select
                className="w-full border rounded-md px-3 py-2"
                value={formData.outputFormat}
                onChange={(e) =>
                  setFormData({ ...formData, outputFormat: e.target.value })
                }
              >
                <option value="jpg">JPG</option>
                <option value="png">PNG</option>
                <option value="webp">WebP</option>
              </select>

              <div className="flex gap-3 pt-2">

                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
                >
                  Save
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 border py-2 rounded-md hover:bg-gray-100"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>
      )}
    </div>
  );
}