// import React, { useState } from 'react';
// import './ContactForm.css';

// const ContactForm = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     phone: '',
//     message: ''
//   });
//   const [errors, setErrors] = useState({});
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [showSuccessPopup, setShowSuccessPopup] = useState(false);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
    
//     if (errors[name]) {
//       setErrors(prev => ({
//         ...prev,
//         [name]: ''
//       }));
//     }
//   };

//   const validateEmail = (email) => {
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     return emailRegex.test(email);
//   };

//   const validateForm = () => {
//     const errors = {};

//     if (!formData.name.trim()) {
//       errors.name = 'Name is required';
//     }

//     if (!formData.email.trim()) {
//       errors.email = 'Email is required';
//     } else if (!validateEmail(formData.email)) {
//       errors.email = 'Please enter a valid email address';
//     }

//     if (!formData.phone.trim()) {
//       errors.phone = 'Phone is required';
//     }

//     if (!formData.message.trim()) {
//       errors.message = 'Message is required';
//     }

//     return errors;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
    
//     const formErrors = validateForm();
//     if (Object.keys(formErrors).length > 0) {
//       setErrors(formErrors);
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           name: formData.name,
//           email: formData.email,
//           phone: formData.phone,
//           message: formData.message
//         })
//       });

//       if (response.ok) {
//         // Show success popup
//         setShowSuccessPopup(true);
//         // Reset form
//         setFormData({
//           name: '',
//           email: '',
//           phone: '',
//           message: ''
//         });
//       } else {
//         alert('Error submitting form. Please try again.');
//       }
//     } catch (error) {
//       alert('Error submitting form. Please try again.');
//       console.error('API Error:', error);
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const closePopup = () => {
//     setShowSuccessPopup(false);
//   };

//   return (
//     <div className="contact-form-container">
//       <form onSubmit={handleSubmit} className="contact-form">
//         <h2>Contact Us</h2>
        
//         <div className="form-group">
//           <label htmlFor="name">Name *</label>
//           <input
//             type="text"
//             id="name"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             className={errors.name ? 'error' : ''}
//             placeholder="Enter your name"
//           />
//           {errors.name && <span className="error-message">{errors.name}</span>}
//         </div>

//         <div className="form-group">
//           <label htmlFor="email">Email *</label>
//           <input
//             type="email"
//             id="email"
//             name="email"
//             value={formData.email}
//             onChange={handleChange}
//             className={errors.email ? 'error' : ''}
//             placeholder="Enter your email"
//           />
//           {errors.email && <span className="error-message">{errors.email}</span>}
//         </div>

//         <div className="form-group">
//           <label htmlFor="phone">Phone *</label>
//           <input
//             type="tel"
//             id="phone"
//             name="phone"
//             value={formData.phone}
//             onChange={handleChange}
//             className={errors.phone ? 'error' : ''}
//             placeholder="Enter your phone number"
//           />
//           {errors.phone && <span className="error-message">{errors.phone}</span>}
//         </div>

//         <div className="form-group">
//           <label htmlFor="message">Message *</label>
//           <textarea
//             id="message"
//             name="message"
//             value={formData.message}
//             onChange={handleChange}
//             className={errors.message ? 'error' : ''}
//             placeholder="Enter your message"
//             rows="4"
//           />
//           {errors.message && <span className="error-message">{errors.message}</span>}
//         </div>

//         <button 
//           type="submit" 
//           disabled={isSubmitting}
//           className="submit-button"
//         >
//           {isSubmitting ? 'Submitting...' : 'Submit'}
//         </button>
//       </form>

//       {/* Success Popup */}
//       {showSuccessPopup && (
//         <div className="popup-overlay">
//           <div className="success-popup">
//             <div className="popup-content">
//               <div className="success-icon">✓</div>
//               <h3>Message Sent Successfully!</h3>
//               <p>Thank you for contacting us. We'll get back to you soon.</p>
//               <button onClick={closePopup} className="popup-close-btn">
//                 OK
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ContactForm;

import React, { useState } from 'react';
import './ContactForm.css';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      errors.phone = 'Phone is required';
    }

    if (!formData.message.trim()) {
      errors.message = 'Message is required';
    }

    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://vernanbackend.ezlab.in/api/contact-us/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message
        })
      });

      if (response.ok) {
        // Show success popup
        setShowSuccessPopup(true);
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
      } else {
        alert('Error submitting form. Please try again.');
      }
    } catch (error) {
      alert('Error submitting form. Please try again.');
      console.error('API Error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const closePopup = () => {
    setShowSuccessPopup(false);
  };

  return (
    <div className="contact-form-container">
      <form onSubmit={handleSubmit} className="contact-form">
        <h2>Contact Us</h2>
        
        <div className="form-group">
          <label htmlFor="name">Name *</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={errors.name ? 'error' : ''}
            placeholder="Enter your name"
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email *</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={errors.email ? 'error' : ''}
            placeholder="Enter your email"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone *</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={errors.phone ? 'error' : ''}
            placeholder="Enter your phone number"
          />
          {errors.phone && <span className="error-message">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="message">Message *</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={errors.message ? 'error' : ''}
            placeholder="Enter your message"
            rows="4"
          />
          {errors.message && <span className="error-message">{errors.message}</span>}
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="submit-button"
        >
          {isSubmitting ? 'Submitting...' : 'Submit'}
        </button>
      </form>

      {/* Success Popup */}
      {showSuccessPopup && (
        <div className="popup-overlay">
          <div className="success-popup">
            <div className="popup-content">
              <div className="success-icon">✓</div>
              <h3>Message Sent Successfully!</h3>
              <p>Thank you for contacting us. We'll get back to you soon.</p>
              <button onClick={closePopup} className="popup-close-btn">
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactForm;