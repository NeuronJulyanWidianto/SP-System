import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { sanctionApi } from '../services/api';
import { Sanction, SanctionStatus } from '../types/sanction.types';
import toast from 'react-hot-toast';
import { FileText, Plus, RefreshCw } from 'lucide-react';

export default function SanctionList() {
  const [sanctions, setSanctions] = useState<Sanction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSanctions = async () => {
    setIsLoading(true);
    try {
      const data = await sanctionApi.getAllSanctions();
      setSanctions(data);
    } catch (error) {
      toast.error('Gagal memuat data sanksi');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSanctions();
  }, []);

  const getStatusBadge = (status: SanctionStatus) => {
    const styles = {
      [SanctionStatus.PENDING]: 'bg-yellow-100 text-yellow-800',
      [SanctionStatus.APPROVED]: 'bg-green-100 text-green-800',
      [SanctionStatus.REJECTED]: 'bg-red-100 text-red-800',
    };

    const labels = {
      [SanctionStatus.PENDING]: 'Menunggu',
      [SanctionStatus.APPROVED]: 'Disetujui',
      [SanctionStatus.REJECTED]: 'Ditolak',
    };

    return (
      <span
        className={`px-2 py-1 text-xs font-semibold rounded-full ${styles[status]}`}
      >
        {labels[status]}
      </span>
    );
  };

  const getSanctionTypeBadge = (type: string) => {
    const colors = {
      NONE: 'bg-gray-100 text-gray-800',
      SP1: 'bg-blue-100 text-blue-800',
      SP2: 'bg-orange-100 text-orange-800',
      SP3: 'bg-red-100 text-red-800',
    };

    return (
      <span
        className={`px-2 py-1 text-xs font-semibold rounded ${
          colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800'
        }`}
      >
        {type}
      </span>
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <RefreshCw className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-2" />
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Daftar Sanksi</h1>
          <p className="text-gray-600 mt-1">
            Total: {sanctions.length} sanksi
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={fetchSanctions}
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
          <Link
            to="/create"
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Tambah Sanksi
          </Link>
        </div>
      </div>

      {sanctions.length === 0 ? (
        <div className="bg-white rounded-lg shadow-md p-12 text-center">
          <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            Belum Ada Data Sanksi
          </h3>
          <p className="text-gray-500 mb-6">
            Mulai dengan menambahkan sanksi karyawan baru
          </p>
          <Link
            to="/create"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Tambah Sanksi Pertama
          </Link>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    NIK
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nama Karyawan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tahun
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Jenis Sanksi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    No. Surat
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {sanctions.map((sanction) => (
                  <tr key={sanction.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {sanction.nik}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {sanction.employeeName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {sanction.violationYear}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {getSanctionTypeBadge(sanction.sanctionType)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {sanction.warningLetterNumber}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {getStatusBadge(sanction.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <Link
                        to={`/sanction/${sanction.id}`}
                        className="text-blue-600 hover:text-blue-800 font-medium"
                      >
                        Detail
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
