import { useState } from 'react';
import { db, storage } from '../firebase';
import { collection, addDoc } from "firebase/firestore"; 
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

function FriendForm() {
  const [formData, setFormData] = useState({
    name: '',
    howTheyMet: '',
    whatTheyLike: '',
    image: null,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(true);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData((prevData) => ({
        ...prevData,
        image: files[0],
      }));
    } else {
      setFormData((prevData) => ({
        ...prevData,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!formData.name || !formData.howTheyMet || !formData.whatTheyLike || !formData.image) {
      alert('Please fill out all fields.');
      setIsSubmitting(false);
      return;
    }

    try {
      const storageRef = ref(storage, `images/${Date.now()}_${formData.image.name}`);
      await uploadBytes(storageRef, formData.image);
      const imageUrl = await getDownloadURL(storageRef);

      await addDoc(collection(db, "pooja_submissions"), {
        name: formData.name,
        howTheyMet: formData.howTheyMet,
        whatTheyLike: formData.whatTheyLike,
        imageUrl: imageUrl,
      });

      console.log('Submission saved successfully!');
      alert('Your submission has been recorded!');

      setFormData({ name: '', howTheyMet: '', whatTheyLike: '', image: null });

    } catch (error) {
      console.error('Error saving submission:', error);
      alert('There was an error saving your submission. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <div className="bg-pastel-bg min-h-screen flex items-center justify-center p-4 font-mono text-pastel-text">
      <div className="w-full max-w-sm md:max-w-xl p-6 space-y-6 bg-pastel-card rounded-xl shadow-lg border-2 border-pastel-border">
        <h2 className="text-3xl font-bold text-center uppercase tracking-wider text-pastel-pink drop-shadow-md">
          Guess The Person
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col">
            <label className="mb-1 text-lg">What is your name?</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="bg-soft-gray p-2 rounded border border-pastel-border focus:outline-none focus:ring-2 focus:ring-pastel-pink text-pastel-text"
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-1 text-lg">How did you meet Pooja?</label>
            <textarea
              name="howTheyMet"
              value={formData.howTheyMet}
              onChange={handleChange}
              className="bg-soft-gray p-2 rounded border border-pastel-border focus:outline-none focus:ring-2 focus:ring-pastel-pink text-pastel-text h-24 resize-none"
            ></textarea>
          </div>
          <div className="flex flex-col">
            <label className="mb-1 text-lg">One thing you like about her:</label>
            <textarea
              name="whatTheyLike"
              value={formData.whatTheyLike}
              onChange={handleChange}
              className="bg-soft-gray p-2 rounded border border-pastel-border focus:outline-none focus:ring-2 focus:ring-pastel-pink text-pastel-text h-24 resize-none"
            ></textarea>
          </div>
          <div className="flex flex-col">
            <label className="mb-1 text-lg">Upload a picture:</label>
            <input
              type="file"
              name="image"
              accept="image/*"
              capture="user"
              onChange={handleChange}
              className="file:bg-pastel-pink file:text-pastel-card file:font-bold file:border-0 file:rounded-md file:px-4 file:py-2 file:cursor-pointer"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-2 px-4 mt-6 bg-pastel-pink text-pastel-card font-bold rounded-lg shadow-lg hover:bg-pastel-pink/80 transition-colors uppercase tracking-wider disabled:opacity-50"
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>
      </div>

      {showInfoModal && (
        <div className="fixed inset-0 flex items-center justify-center z-50 p-4 font-mono backdrop-blur-sm">
          <div className="relative w-full max-w-sm md:max-w-md bg-transparent p-4">
            <button
              onClick={() => setShowInfoModal(false)}
              className="absolute top-2 right-2 text-3xl font-bold leading-none text-pastel-pink hover:text-pastel-pink/80"
            >
              &times;
            </button>
            <img
              src="/info.png"
              alt="Welcome to Pooja's party!"
              className="w-full h-full"
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default FriendForm;