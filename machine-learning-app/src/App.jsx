import { useState, useRef } from "react"
import axios from "axios"
import "./App.css"

function App() {
  const [selectedImage, setSelectedImage] = useState(null)
  const [prediction, setPrediction] = useState(null)
  const [croppedImage, setCroppedImage] = useState(null) // ✅ new state
  const fileInputRef = useRef(null)
  const [selectedFile, setSelectedFile] = useState(null)

  const predict = async () => {
    if (!selectedFile) {
      alert("Please select an image first!");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const response = await axios.post(
        "https://frluemdemu-banana-tissue-classifier-2.hf.space/predict",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      console.log("Prediction result:", response.data);
      setPrediction(response.data.predicted_class_name);
      setCroppedImage(`data:image/jpeg;base64,${response.data.cropped_image}`);
    } catch (error) {
      console.error("Failed to get prediction:", error);
      alert("Prediction failed. Check console for details.");
    }
  };


  const handleImageChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedImage(URL.createObjectURL(file))
      setSelectedFile(file)
      console.log("Selected file:", file)
    }
  }

  const openFilePicker = () => {
    fileInputRef.current.click()
  }

  return (
    <div className="flex flex-col items-center justify-center w-full container overflow-hidden">
      {/* Title */}
      <h1 className="text-[30px] font-semibold text-center">Banana Tissue Culture Stage Detector</h1>

      <div className="flex flex-col items-center justify-center gap-2 w-full">
        {/* Original Image */}
        <div className="flex flex-col items-center w-full">
          <h2 className="text-lg font-medium">Original Image:</h2>
          <div className="w-56 h-56 bg-amber-50 flex items-center justify-center rounded-2xl">
            {selectedImage ? (
              <img src={selectedImage} alt="Selected" className="max-w-full max-h-full object-contain" />
            ) : (
              <p className="text-gray-500 text-sm text-center">No image selected</p>
            )}
          </div>
        </div>

        {/* Cropped Image */}
        <div className="flex flex-col items-center w-full">
          <h2 className="text-lg font-medium">Cropped Image:</h2>
          <div className="w-56 h-56 bg-gray-100 flex items-center justify-center rounded-2xl">
            {croppedImage ? (
              <img src={croppedImage} alt="Cropped" className="max-w-full max-h-full object-contain" />
            ) : (
              <p className="text-gray-500 text-sm text-center">No cropped image</p>
            )}
          </div>
        </div>

        {/* Prediction Result */}
        <div className="flex flex-col items-center w-full">
          <h2 className="text-lg font-medium">Prediction Result:</h2>
          <div className="w-56 bg-gray-200 text-center py-3 rounded-lg">
            {prediction ? (
              <p className="text-gray-800 text-lg font-semibold">{prediction}</p>
            ) : (
              <p className="text-gray-600 text-sm">No prediction yet</p>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-row gap-4 mt-2">
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 shadow-md" onClick={predict}>
            Predict
          </button>

          <button
            className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 shadow-md"
            onClick={openFilePicker}
          >
            New Image
          </button>

          <input type="file" accept="image/*" onChange={handleImageChange} ref={fileInputRef} className="hidden" />
        </div>
      </div>
    </div>
  )
}

export default App
