
const DetailedTaskView = ({ selectedTask, setSelectedTask }) => {
  return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-[#1e293b] rounded-lg p-6 w-full max-w-lg shadow-lg border border-[#334155]">
              <h3 className="text-lg font-bold text-sky-300 mb-2">
                  {selectedTask.title}
              </h3>
              <p className="text-sm text-gray-300 mb-4">
                  {selectedTask.description}
              </p>
              <p>
                  <span className="font-semibold text-sky-400">Category:</span>{" "}
                  {selectedTask.category}
              </p>
              <p>
                  <span className="font-semibold text-sky-400">Status:</span>{" "}
                  {selectedTask.status}
              </p>
              <p>
                  <span className="font-semibold text-sky-400">Date:</span>{" "}
                  {new Date(selectedTask.date).toLocaleDateString()}
              </p>

              <div className="mt-4">
                  <h4 className="font-semibold text-sky-400 mb-2">Assigned To:</h4>
                  {selectedTask.assignedTo.map((a, idx) => (
                      <div
                          key={idx}
                          className="bg-[#0f172a] px-3 py-2 rounded mb-2"
                      >
                          {/* Employee Name */}
                          <div className="flex justify-between">
                              <span>{a.employee?.username}</span>
                              <span>
                                  {a.accepted
                                      ? "✅ Accepted"
                                      : a.rejected
                                          ? "❌ Rejected"
                                          : "⏳ Pending"}
                              </span>
                              {a.completed && <span className="text-green-400">✔ Done</span>}
                          </div>

                          {/* Completed Date */}
                          {a.completedDate ? (
                              <div>
                                  <p className="text-xs text-gray-400">
                                      Completed on:{" "}
                                      {new Date(a.completedDate).toLocaleDateString()}
                                  </p>
                                  {a.workLink && (
                                      <a
                                          href={a.workLink}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="text-xs text-blue-400 hover:underline ml-1"
                                      >
                                          View Work
                                      </a>
                                  )}
                              </div>
                          ) : (
                              <div>
                                  <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                                      <div
                                          className="bg-green-500 h-2 rounded-full"
                                          style={{ width: `${a.progress ?? 0}%` }}
                                      />
                                  </div>
                                  <p className="text-xs text-gray-400 mt-1">
                                      Progress: {a.progress ?? 0}%
                                  </p>
                              </div>
                          )}
                      </div>
                  ))}
              </div>

              <div className="mt-6 text-right">
                  <button
                      onClick={() => setSelectedTask(null)}
                      className="bg-sky-500 px-4 py-1 rounded hover:bg-sky-600"
                  >
                      Close
                  </button>
              </div>
          </div>
      </div>
  )
}

export default DetailedTaskView
