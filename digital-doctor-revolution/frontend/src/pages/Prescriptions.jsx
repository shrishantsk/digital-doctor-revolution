import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from 'react-query'
import { prescriptionAPI } from '../services/api'
import { Plus, Edit, Trash2, Eye } from 'lucide-react'

const Prescriptions = () => {
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [editingPrescription, setEditingPrescription] = useState(null)
  const [formData, setFormData] = useState({
    diagnosis: '',
    medications: [{ name: '', dosage: '', frequency: '', duration: '' }],
    instructions: '',
    follow_up_date: ''
  })
  
  const queryClient = useQueryClient()

  const { data: prescriptions, isLoading } = useQuery(
    'prescriptions',
    () => prescriptionAPI.getPrescriptions().then(res => res.data.data)
  )

  const createMutation = useMutation(
    (data) => prescriptionAPI.createPrescription(data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('prescriptions')
        setShowCreateForm(false)
        resetForm()
      }
    }
  )

  const updateMutation = useMutation(
    ({ id, data }) => prescriptionAPI.updatePrescription(id, data),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('prescriptions')
        setEditingPrescription(null)
        resetForm()
      }
    }
  )

  const deleteMutation = useMutation(
    (id) => prescriptionAPI.deletePrescription(id),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('prescriptions')
      }
    }
  )

  const resetForm = () => {
    setFormData({
      diagnosis: '',
      medications: [{ name: '', dosage: '', frequency: '', duration: '' }],
      instructions: '',
      follow_up_date: ''
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleMedicationChange = (index, field, value) => {
    const newMedications = [...formData.medications]
    newMedications[index][field] = value
    setFormData({
      ...formData,
      medications: newMedications
    })
  }

  const addMedication = () => {
    setFormData({
      ...formData,
      medications: [...formData.medications, { name: '', dosage: '', frequency: '', duration: '' }]
    })
  }

  const removeMedication = (index) => {
    if (formData.medications.length > 1) {
      const newMedications = formData.medications.filter((_, i) => i !== index)
      setFormData({
        ...formData,
        medications: newMedications
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const submitData = {
      ...formData,
      medications: formData.medications.filter(m => m.name.trim() !== '')
    }
    
    if (editingPrescription) {
      updateMutation.mutate({ id: editingPrescription._id, data: submitData })
    } else {
      createMutation.mutate(submitData)
    }
  }

  const startEdit = (prescription) => {
    setEditingPrescription(prescription)
    setFormData({
      diagnosis: prescription.diagnosis || '',
      medications: prescription.medications?.length > 0 
        ? prescription.medications 
        : [{ name: '', dosage: '', frequency: '', duration: '' }],
      instructions: prescription.instructions || '',
      follow_up_date: prescription.follow_up_date ? prescription.follow_up_date.split('T')[0] : ''
    })
    setShowCreateForm(true)
  }

  return (
    <div>
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Prescriptions</h1>
          <p className="mt-1 text-sm text-gray-600">
            Manage your prescriptions and AI-validated treatments
          </p>
        </div>
        <button
          onClick={() => {
            setEditingPrescription(null)
            resetForm()
            setShowCreateForm(true)
          }}
          className="btn-primary flex items-center"
        >
          <Plus className="h-5 w-5 mr-2" />
          New Prescription
        </button>
      </div>

      {/* Create/Edit Form */}
      {showCreateForm && (
        <div className="card mb-8">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            {editingPrescription ? 'Edit Prescription' : 'Create New Prescription'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Diagnosis
              </label>
              <input
                type="text"
                name="diagnosis"
                value={formData.diagnosis}
                onChange={handleChange}
                className="input-field"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Medications
              </label>
              {formData.medications.map((med, index) => (
                <div key={index} className="grid grid-cols-2 gap-4 mb-4 p-4 border border-gray-200 rounded-lg">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Name</label>
                    <input
                      type="text"
                      value={med.name}
                      onChange={(e) => handleMedicationChange(index, 'name', e.target.value)}
                      className="input-field"
                      placeholder="Medication name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Dosage</label>
                    <input
                      type="text"
                      value={med.dosage}
                      onChange={(e) => handleMedicationChange(index, 'dosage', e.target.value)}
                      className="input-field"
                      placeholder="e.g., 5mg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Frequency</label>
                    <input
                      type="text"
                      value={med.frequency}
                      onChange={(e) => handleMedicationChange(index, 'frequency', e.target.value)}
                      className="input-field"
                      placeholder="e.g., 2x daily"
                    />
                  </div>
                  <div className="flex items-end">
                    <div className="flex-1">
                      <label className="block text-xs font-medium text-gray-500 mb-1">Duration</label>
                      <input
                        type="text"
                        value={med.duration}
                        onChange={(e) => handleMedicationChange(index, 'duration', e.target.value)}
                        className="input-field"
                        placeholder="e.g., 7 days"
                      />
                    </div>
                    {formData.medications.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeMedication(index)}
                        className="ml-2 p-2 text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={addMedication}
                className="btn-secondary text-sm"
              >
                + Add Medication
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Instructions
              </label>
              <textarea
                name="instructions"
                value={formData.instructions}
                onChange={handleChange}
                rows={3}
                className="input-field"
                placeholder="Additional instructions for the patient"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Follow-up Date
              </label>
              <input
                type="date"
                name="follow_up_date"
                value={formData.follow_up_date}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false)
                  setEditingPrescription(null)
                  resetForm()
                }}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={createMutation.isLoading || updateMutation.isLoading}
                className="btn-primary"
              >
                {createMutation.isLoading || updateMutation.isLoading
                  ? 'Saving...'
                  : editingPrescription
                  ? 'Update Prescription'
                  : 'Create Prescription'
                }
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Prescriptions List */}
      <div className="card">
        <h2 className="text-lg font-medium text-gray-900 mb-4">All Prescriptions</h2>
        {isLoading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-2 text-sm text-gray-500">Loading prescriptions...</p>
          </div>
        ) : prescriptions?.length > 0 ? (
          <div className="overflow-hidden">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Diagnosis
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Medications
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {prescriptions.map((prescription) => (
                  <tr key={prescription._id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {prescription.diagnosis}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {prescription.medications?.length || 0} medications
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        prescription.status === 'active' 
                          ? 'bg-green-100 text-green-800'
                          : prescription.status === 'completed'
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {prescription.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(prescription.prescription_date).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => startEdit(prescription)}
                          className="text-primary-600 hover:text-primary-900"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteMutation.mutate(prescription._id)}
                          className="text-red-600 hover:text-red-900"
                          disabled={deleteMutation.isLoading}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-8">
            <FileText className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No prescriptions</h3>
            <p className="mt-1 text-sm text-gray-500">
              Get started by creating a new prescription.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Prescriptions
