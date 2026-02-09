import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  X,
  Send,
  ChevronLeft,
  Sparkles,
  Heart,
  Star,
  Cake,
  Donut,
  FileText,
} from 'lucide-react';

interface OrderDetails {
  weight: string;
  materialRequirements: string;
  flavor: string;
  name: string;
  occasion: string;
  design: string;
  customerName: string;
  phone: string;
  pickupDate: string;
  quantity: string;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1); // Start at -1 for product selection
  const [productType, setProductType] = useState('');
  const [showOtherInput, setShowOtherInput] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [orderDetails, setOrderDetails] = useState<OrderDetails>({
    weight: '',
    materialRequirements: '',
    flavor: '',
    name: '',
    occasion: '',
    design: '',
    customerName: '',
    phone: '',
    pickupDate: '',
    quantity: '',
  });

  // Product selection options
  const productOptions = [
    { id: 'cake', name: 'Custom Cakes', emoji: '🎂', icon: Cake },
    { id: 'cupcake', name: 'Cupcakes', emoji: '🧁', icon: Cake },
    { id: 'donut', name: 'Donuts', emoji: '🍩', icon: Donut },
    { id: 'festival', name: 'Festival Specials', emoji: '🎉', icon: FileText },
    { id: 'chocolate', name: 'Customized Chocolates', emoji: '🍫', icon: Heart },
    { id: 'cheesecake', name: 'Cheesecakes', emoji: '🍰', icon: Cake },
  ];

  const getStepsForProduct = (type: string) => {
    const baseSteps = [
      {
        question: `Great choice! What flavor would you prefer for your ${type}?`,
        options: [
          'Chocolate',
          'Vanilla',
          'Strawberry',
          'Butterscotch',
          'Other',
        ],
        field: 'flavor' as keyof OrderDetails,
      },
    ];

    if (type === 'cake') {
      return [
        {
          question: "Perfect! Let's create your custom cake. What weight would you like?",
          options: ['250g', '500g', '1kg', 'Other'],
          field: 'weight' as keyof OrderDetails,
        },
        {
          question: 'Do you have any specific material requirements?',
          options: ['Regular', 'Sugar-Free', 'Millet Cake', 'Diet Cake', 'No special requirements', 'Other'],
          field: 'materialRequirements' as keyof OrderDetails,
        },
        ...baseSteps.slice(0, 1),
        {
          question: 'What name should be written on the cake?',
          field: 'name' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: "What's the special occasion? (optional)",
          field: 'occasion' as keyof OrderDetails,
          isInput: true,
          optional: true,
        },
        {
          question: 'Any custom design or decoration requests? (optional)',
          field: 'design' as keyof OrderDetails,
          isInput: true,
          optional: true,
        },
        {
          question: "What's your name?",
          field: 'customerName' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'Your phone number?',
          field: 'phone' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'When would you like to pick up the cake?',
          field: 'pickupDate' as keyof OrderDetails,
          isInput: true,
          isDate: true,
        },
      ];
    } else if (type === 'cupcake') {
      return [
        {
          question: "Excellent! How many cupcakes would you like?",
          options: ['6 pieces', '12 pieces', '24 pieces', 'Other'],
          field: 'quantity' as keyof OrderDetails,
        },
        ...baseSteps,
        {
          question: 'Any special decoration requests? (optional)',
          field: 'design' as keyof OrderDetails,
          isInput: true,
          optional: true,
        },
        {
          question: "What's your name?",
          field: 'customerName' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'Your phone number?',
          field: 'phone' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'When would you like to pick up the cupcakes?',
          field: 'pickupDate' as keyof OrderDetails,
          isInput: true,
          isDate: true,
        },
      ];
    } else if (type === 'donut') {
      return [
        {
          question: "Wonderful! How many donuts would you like?",
          options: ['6 pieces', '12 pieces', '24 pieces', 'Other'],
          field: 'quantity' as keyof OrderDetails,
        },
        ...baseSteps,
        {
          question: 'Any special glaze or topping requests? (optional)',
          field: 'design' as keyof OrderDetails,
          isInput: true,
          optional: true,
        },
        {
          question: "What's your name?",
          field: 'customerName' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'Your phone number?',
          field: 'phone' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'When would you like to pick up the donuts?',
          field: 'pickupDate' as keyof OrderDetails,
          isInput: true,
          isDate: true,
        },
      ];
    } else if (type === 'festival') {
      return [
        {
          question: "Amazing choice! What weight would you like for your festival cake?",
          options: ['500g', '1kg', '1.5kg', 'Other'],
          field: 'weight' as keyof OrderDetails,
        },
        {
          question: 'What flavor would you prefer for your festival cake?',
          options: [
            'Chocolate',
            'Vanilla',
            'Strawberry',
            'Butterscotch',
            'Other',
          ],
          field: 'flavor' as keyof OrderDetails,
        },
        {
          question: 'What festival theme would you like?',
          field: 'occasion' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'Any specific design or decoration requests? (optional)',
          field: 'design' as keyof OrderDetails,
          isInput: true,
          optional: true,
        },
        {
          question: "What's your name?",
          field: 'customerName' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'Your phone number?',
          field: 'phone' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'When would you like to pick up the cake?',
          field: 'pickupDate' as keyof OrderDetails,
          isInput: true,
          isDate: true,
        },
      ];
    } else if (type === 'chocolate') {
      return [
        {
          question: "Fantastic! How many pieces of customized chocolates would you like?",
          options: ['12 pieces', '24 pieces', '50 pieces', 'Other'],
          field: 'quantity' as keyof OrderDetails,
        },
        {
          question: 'What type of chocolate would you prefer?',
          options: [
            'Dark Chocolate',
            'Milk Chocolate',
            'White Chocolate',
            'Mixed',
            'Other',
          ],
          field: 'flavor' as keyof OrderDetails,
        },
        {
          question: 'Any custom message or name to be written? (optional)',
          field: 'name' as keyof OrderDetails,
          isInput: true,
          optional: true,
        },
        {
          question: 'What shape or theme would you like? (optional)',
          field: 'design' as keyof OrderDetails,
          isInput: true,
          optional: true,
        },
        {
          question: "What's your name?",
          field: 'customerName' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'Your phone number?',
          field: 'phone' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'When would you like to pick up the chocolates?',
          field: 'pickupDate' as keyof OrderDetails,
          isInput: true,
          isDate: true,
        },
      ];
    } else if (type === 'cheesecake') {
      return [
        {
          question: "Delicious choice! What size cheesecake would you like?",
          options: ['6 inch', '8 inch', '10 inch', 'Other'],
          field: 'weight' as keyof OrderDetails,
        },
        {
          question: 'What flavor would you prefer?',
          options: [
            'Classic Vanilla',
            'Strawberry',
            'Blueberry',
            'Chocolate',
            'Other',
          ],
          field: 'flavor' as keyof OrderDetails,
        },
        {
          question: 'Any special toppings or decoration requests? (optional)',
          field: 'design' as keyof OrderDetails,
          isInput: true,
          optional: true,
        },
        {
          question: "What's your name?",
          field: 'customerName' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'Your phone number?',
          field: 'phone' as keyof OrderDetails,
          isInput: true,
        },
        {
          question: 'When would you like to pick up the cheesecake?',
          field: 'pickupDate' as keyof OrderDetails,
          isInput: true,
          isDate: true,
        },
      ];
    }
    return baseSteps;
  };

  const [steps, setSteps] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    const handleOpenChatbot = (event: CustomEvent) => {
      const { productType: newProductType } = event.detail;
      if (newProductType && newProductType !== '') {
        setProductType(newProductType);
        setSteps(getStepsForProduct(newProductType));
        setCurrentStep(0); // Skip product selection
      } else {
        setCurrentStep(-1); // Show product selection
      }
      setIsOpen(true);
      resetChat();
    };

    window.addEventListener('openChatbot', handleOpenChatbot as EventListener);
    return () => {
      window.removeEventListener(
        'openChatbot',
        handleOpenChatbot as EventListener
      );
    };
  }, []);

  // Simulate typing effect when opening chatbot or changing steps
  useEffect(() => {
    if (isOpen) {
      setIsTyping(true);
      const timer = setTimeout(() => setIsTyping(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, currentStep]);

  const handleProductSelection = (selectedProductType: string) => {
    setProductType(selectedProductType);
    setSteps(getStepsForProduct(selectedProductType));
    setCurrentStep(0);
  };

  const handleOptionClick = (option: string) => {
    if (option === 'Other') {
      setShowOtherInput(true);
      return;
    }

    const field = steps[currentStep].field;
    setOrderDetails((prev) => ({
      ...prev,
      [field]: option,
    }));
    nextStep();
  };

  const handleInputSubmit = () => {
    const field = steps[currentStep].field;
    let value = inputValue.trim();
    
    console.log('handleInputSubmit called with:', { field, value, isDate: steps[currentStep].isDate });
    
    // Special handling for date fields
    if (steps[currentStep].isDate && value) {
      console.log('Date input received:', value);
      // Store the date value directly - it comes in YYYY-MM-DD format from HTML date input
      setOrderDetails((prev) => ({
        ...prev,
        [field]: value,
      }));
      setInputValue('');
      nextStep();
      return;
    }
    
    // For other fields, check if we have a value or if it's optional
    if (value || steps[currentStep].optional) {
      console.log('Setting field:', field, 'with value:', value);
      
      setOrderDetails((prev) => ({
        ...prev,
        [field]: value,
      }));
      setInputValue('');
      nextStep();
    } else if (steps[currentStep].isDate && !value) {
      // For date fields, if no value is provided, still allow to proceed but mark as not specified
      console.log('Date field with no value, proceeding...');
      setOrderDetails((prev) => ({
        ...prev,
        [field]: '',
      }));
      setInputValue('');
      nextStep();
    }
  };

  const handleOtherInputSubmit = () => {
    const field = steps[currentStep].field;
    const value = inputValue.trim();
    
    console.log('handleOtherInputSubmit called with:', { field, value });
    
    if (value || steps[currentStep].optional) {
      console.log('Setting other field:', field, 'with value:', value);
      
      setOrderDetails((prev) => ({
        ...prev,
        [field]: value,
      }));
      setInputValue('');
      setShowOtherInput(false);
      nextStep();
    }
  };

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      sendToWhatsApp();
    }
  };

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      setShowOtherInput(false);
      setInputValue('');
      // Clear the current field value when going back
      const field = steps[currentStep].field;
      setOrderDetails((prev) => ({
        ...prev,
        [field]: '',
      }));
    } else if (currentStep === 0) {
      // Go back to product selection
      setCurrentStep(-1);
      setProductType('');
      setSteps([]);
      resetChat();
    }
  };

  const formatDateForWhatsApp = (dateString: string) => {
    console.log('Formatting date:', dateString);
    
    if (!dateString || dateString.trim() === '') {
      return 'Not specified';
    }
    
    try {
      // Handle YYYY-MM-DD format from HTML date input
      if (dateString.includes('-') && dateString.length === 10) {
        const [year, month, day] = dateString.split('-');
        const date = new Date(parseInt(year), parseInt(month) - 1, parseInt(day));
        
        if (!isNaN(date.getTime())) {
          const formatted = date.toLocaleDateString('en-IN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          });
          console.log('Successfully formatted date:', formatted);
          return formatted;
        }
      }
      
      // Try parsing as regular date
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        const formatted = date.toLocaleDateString('en-IN', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });
        console.log('Successfully formatted date (fallback):', formatted);
        return formatted;
      }
      
      // If all else fails, return the original string
      console.log('Could not parse date, returning original:', dateString);
      return dateString;
    } catch (error) {
      console.log('Date formatting error:', error);
      return dateString || 'Not specified';
    }
  };

  const saveToGoogleSheets = async (orderData: any) => {
    // Replace this URL with your Google Apps Script Web App URL
    // You can also use environment variable: import.meta.env.VITE_GOOGLE_SHEETS_URL
    const GOOGLE_SHEETS_URL = import.meta.env.VITE_GOOGLE_SHEETS_URL || '';
    
    if (!GOOGLE_SHEETS_URL) {
      console.log('Google Sheets URL not configured. Skipping sheet save.');
      return;
    }

    try {
      await fetch(GOOGLE_SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors', // Required for Google Apps Script
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      // Note: With no-cors mode, we can't read the response
      // But the data will still be sent to Google Sheets
      console.log('Order data sent to Google Sheets');
    } catch (error) {
      console.error('Error saving to Google Sheets:', error);
      // Don't block the order flow if sheet save fails
    }
  };

  const sendToWhatsApp = async () => {
    console.log('Order details before sending:', orderDetails);
    console.log('Pickup date value:', orderDetails.pickupDate);
    
    // Prepare data for Google Sheets
    const sheetData = {
      productType: productType.charAt(0).toUpperCase() + productType.slice(1),
      weight: orderDetails.weight || orderDetails.quantity || '',
      materialRequirements: orderDetails.materialRequirements || '',
      flavor: orderDetails.flavor || '',
      name: orderDetails.name || '',
      occasion: orderDetails.occasion || '',
      design: orderDetails.design || '',
      customerName: orderDetails.customerName || '',
      phone: orderDetails.phone || '',
      pickupDate: formatDateForWhatsApp(orderDetails.pickupDate),
    };

    // Save to Google Sheets (async, won't block)
    saveToGoogleSheets(sheetData);
    
    let message = `New ${
      productType.charAt(0).toUpperCase() + productType.slice(1)
    } Order from Cloud Cake Website:\n\n`;

    if (productType === 'cake') {
      message += `🎂 *Order Details:*
Weight: ${orderDetails.weight}
${orderDetails.materialRequirements ? `Material Requirements: ${orderDetails.materialRequirements}\n` : ''}Flavor: ${orderDetails.flavor}
Name on cake: ${orderDetails.name}
${orderDetails.occasion ? `Occasion: ${orderDetails.occasion}\n` : ''}${
        orderDetails.design ? `Design: ${orderDetails.design}\n` : ''
      }`;
    } else if (productType === 'cupcake') {
      message += `🧁 *Order Details:*
Quantity: ${orderDetails.quantity}
Flavor: ${orderDetails.flavor}
${orderDetails.design ? `Decoration: ${orderDetails.design}\n` : ''}`;
    } else if (productType === 'donut') {
      message += `🍩 *Order Details:*
Quantity: ${orderDetails.quantity}
Flavor: ${orderDetails.flavor}
${orderDetails.design ? `Glaze/Topping: ${orderDetails.design}\n` : ''}`;
    } else if (productType === 'festival') {
      message += `🎉 *Festival Special Order Details:*
Weight: ${orderDetails.weight}
Flavor: ${orderDetails.flavor}
Festival Theme: ${orderDetails.occasion}
${orderDetails.design ? `Design: ${orderDetails.design}\n` : ''}`;
    } else if (productType === 'chocolate') {
      message += `🍫 *Customized Chocolates Order Details:*
Quantity: ${orderDetails.quantity}
Type: ${orderDetails.flavor}
${orderDetails.name ? `Custom Message: ${orderDetails.name}\n` : ''}${
        orderDetails.design ? `Shape/Theme: ${orderDetails.design}\n` : ''
      }`;
    } else if (productType === 'cheesecake') {
      message += `🍰 *Cheesecake Order Details:*
Size: ${orderDetails.weight}
Flavor: ${orderDetails.flavor}
${orderDetails.design ? `Toppings: ${orderDetails.design}\n` : ''}`;
    }

    message += `\n\n👤 *Customer Details:*
Name: ${orderDetails.customerName}
Phone: ${orderDetails.phone}
Pickup Date: ${formatDateForWhatsApp(orderDetails.pickupDate)}

Thank you for choosing Cloud Cake! `;

    console.log('Final WhatsApp message:', message);

    const whatsappUrl = `https://wa.me/+919714026266?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, '_blank');
    resetChat();
  };

  const resetChat = () => {
    setCurrentStep(-1);
    setShowOtherInput(false);
    setOrderDetails({
      weight: '',
      materialRequirements: '',
      flavor: '',
      name: '',
      occasion: '',
      design: '',
      customerName: '',
      phone: '',
      pickupDate: '',
      quantity: '',
    });
    setInputValue('');
    setProductType('');
    setSteps([]);
  };

  const closeChatbot = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsOpen(false);
    resetChat();
  };

  const openChatbot = () => {
    setIsOpen(true);
    resetChat();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      closeChatbot(e);
    }
  };

  const getPlaceholder = () => {
    const field = steps[currentStep]?.field;
    if (field === 'weight') return 'e.g., 2kg, 1.5kg...';
    if (field === 'flavor') return 'e.g., Red velvet, Lemon...';
    if (field === 'quantity') return 'e.g., 18 pieces, 30 pieces...';
    if (field === 'pickupDate') return 'Select pickup date';
    if (field === 'phone') return 'e.g., 9876543210';
    if (field === 'customerName') return 'Your full name';
    return steps[currentStep]?.optional ? 'Optional...' : 'Type your answer...';
  };

  const getProductEmoji = () => {
    switch (productType) {
      case 'cake':
        return '🎂';
      case 'cupcake':
        return '🧁';
      case 'donut':
        return '🍩';
      case 'festival':
        return '🎉';
      case 'chocolate':
        return '🍫';
      case 'cheesecake':
        return '🍰';
      default:
        return '🎂';
    }
  };

  const getCurrentQuestion = () => {
    if (currentStep === -1) {
      return "Hi! Welcome to Cloud Cake! 🎂 What would you like to order today?";
    }
    return steps[currentStep]?.question || '';
  };

  // Get minimum date (today) for date input
  const getMinDate = () => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  };

  return (
    <>
      {/* Enhanced Floating Chat Button with More Bounce */}
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50">
        <div className="relative">
          {/* Enhanced pulse rings with more animation */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 animate-ping opacity-20"></div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-400 to-purple-500 animate-pulse opacity-30"></div>
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-rose-400 to-indigo-500 animate-ping opacity-15 delay-500"></div>

          <button
            onClick={openChatbot}
            className="relative bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-600 text-white p-4 rounded-full shadow-2xl hover:shadow-purple-500/25 transform hover:scale-110 transition-all duration-300 group animate-bounce"
            style={{
              animation: 'bounce 2s infinite, glow-pulse 3s ease-in-out infinite'
            }}
          >
            <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />

            {/* Enhanced floating sparkles */}
            <Sparkles className="absolute -top-1 -right-1 w-4 h-4 text-yellow-300 animate-bounce delay-200" />
            <Heart className="absolute -bottom-1 -left-1 w-3 h-3 text-pink-300 animate-pulse delay-700" />
            <Star className="absolute top-0 left-0 w-2 h-2 text-white animate-ping delay-1000" />
          </button>
        </div>
      </div>

      {/* Chatbot Modal with Enhanced Design */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-gradient-to-br from-black/60 via-purple-900/20 to-pink-900/20 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300"
          onClick={handleBackdropClick}
        >
          <div
            className="bg-white/95 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20 w-full max-w-sm sm:max-w-md max-h-[85vh] sm:max-h-[80vh] overflow-hidden transform animate-in slide-in-from-bottom-4 duration-500"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gradient Header with Glass Effect */}
            <div className="relative bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-600 text-white p-4 sm:p-6 overflow-hidden">
              {/* Animated background elements */}
              <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent"></div>
              <div className="absolute top-0 right-0 w-20 h-20 sm:w-32 sm:h-32 bg-white/5 rounded-full -translate-y-10 translate-x-10 sm:-translate-y-16 sm:translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-16 h-16 sm:w-24 sm:h-24 bg-white/5 rounded-full translate-y-8 -translate-x-8 sm:translate-y-12 sm:-translate-x-12"></div>

              <div className="relative flex items-center justify-between">
                <div className="flex items-center space-x-2 sm:space-x-4">
                  <div className="relative">
                    <div className="bg-white/20 backdrop-blur-sm rounded-xl sm:rounded-2xl p-2 sm:p-3 border border-white/30">
                      <span className="text-lg sm:text-2xl">{productType ? getProductEmoji() : '🎂'}</span>
                    </div>
                    <Star className="absolute -top-0.5 -right-0.5 sm:-top-1 sm:-right-1 w-3 h-3 sm:w-4 sm:h-4 text-yellow-300 animate-spin" />
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-xl bg-gradient-to-r from-white to-pink-100 bg-clip-text">
                      Cloud Cake Assistant
                    </h3>
                    <p className="text-xs sm:text-sm opacity-90 font-medium">
                      ✨ {productType ? `Let's create your perfect ${productType}!` : 'What can we make for you?'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeChatbot}
                  className="text-white hover:text-white bg-white/20 hover:bg-white/30 rounded-lg sm:rounded-xl p-1.5 sm:p-2 transition-all duration-200 backdrop-blur-sm border-2 border-white/40 hover:border-white/60 shadow-md z-50"
                  aria-label="Close chatbot"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5 stroke-2" />
                </button>
              </div>
            </div>

            {/* Chat Content with Enhanced Styling */}
            <div className="p-3 sm:p-6 h-64 sm:h-80 md:h-96 overflow-y-auto bg-gradient-to-b from-gray-50/50 to-white">
              <div className="space-y-3 sm:space-y-6">
                {/* Bot Message with Typing Effect */}
                <div className="flex items-start space-x-2 sm:space-x-3 animate-in slide-in-from-left duration-500">
                  <div className="relative">
                    <div className="bg-gradient-to-br from-pink-100 to-purple-100 rounded-xl sm:rounded-2xl p-2 sm:p-3 border border-pink-200/50 shadow-sm">
                      <span className="text-sm sm:text-lg">{productType ? getProductEmoji() : '🎂'}</span>
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 sm:-bottom-1 sm:-right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full border border-white sm:border-2 animate-pulse"></div>
                  </div>

                  <div className="bg-gradient-to-br from-white to-gray-50/50 rounded-xl sm:rounded-2xl rounded-tl-sm sm:rounded-tl-md p-3 sm:p-4 max-w-[200px] sm:max-w-xs shadow-lg border border-gray-200/50 backdrop-blur-sm">
                    {isTyping ? (
                      <div className="flex space-x-1">
                        <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce"></div>
                        <div
                          className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: '0.1s' }}
                        ></div>
                        <div
                          className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: '0.2s' }}
                        ></div>
                      </div>
                    ) : (
                      <p className="text-gray-800 text-xs sm:text-sm md:text-base font-medium leading-relaxed">
                        {getCurrentQuestion()}
                      </p>
                    )}
                  </div>
                </div>

                {/* Enhanced Options or Input */}
                {!isTyping && (
                  <div className="animate-in slide-in-from-bottom duration-500 delay-300">
                    {/* Product Selection */}
                    {currentStep === -1 ? (
                      <div className="grid grid-cols-2 gap-2 sm:gap-3 ml-8 sm:ml-16">
                        {productOptions.map((product, index) => (
                          <button
                            key={product.id}
                            onClick={() => handleProductSelection(product.id)}
                            className="bg-white/80 backdrop-blur-sm border-2 border-pink-200/60 text-pink-700 hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 hover:border-pink-300 shadow-md hover:shadow-lg px-2 py-2 sm:px-3 sm:py-3 rounded-xl sm:rounded-2xl transition-all duration-300 text-xs font-semibold transform hover:-translate-y-0.5 active:scale-95 flex flex-col items-center space-y-1"
                            style={{ animationDelay: `${index * 100}ms` }}
                          >
                            <span className="text-sm sm:text-lg">{product.emoji}</span>
                            <span className="text-center leading-tight text-[10px] sm:text-xs">{product.name}</span>
                          </button>
                        ))}
                      </div>
                    ) : steps[currentStep]?.options && !showOtherInput ? (
                      <div className="grid grid-cols-2 gap-2 sm:gap-3 ml-8 sm:ml-16">
                        {steps[currentStep].options!.map((option: string, index: number) => (
                          <button
                            key={index}
                            onClick={() => handleOptionClick(option)}
                            className={`${
                              option === 'Other'
                                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 active:scale-95'
                                : 'bg-white/80 backdrop-blur-sm border-2 border-pink-200/60 text-pink-700 hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50 hover:border-pink-300 shadow-md hover:shadow-lg active:scale-95'
                            } px-2 py-2 sm:px-4 sm:py-3 rounded-xl sm:rounded-2xl transition-all duration-300 text-[10px] sm:text-xs md:text-sm font-semibold transform hover:-translate-y-0.5`}
                            style={{ animationDelay: `${index * 100}ms` }}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    ) : currentStep >= 0 ? (
                      <div className="ml-8 sm:ml-16">
                        <div className="flex space-x-2 sm:space-x-3">
                          <div className="flex-1 relative">
                            <input
                              type={
                                steps[currentStep]?.isDate ? 'date' : 'text'
                              }
                              value={inputValue}
                              onChange={(e) => {
                                const newValue = e.target.value;
                                setInputValue(newValue);
                                // Auto-submit date when selected
                                if (steps[currentStep]?.isDate && newValue) {
                                  setTimeout(() => {
                                    const field = steps[currentStep].field;
                                    setOrderDetails((prev) => ({
                                      ...prev,
                                      [field]: newValue,
                                    }));
                                    setInputValue('');
                                    nextStep();
                                  }, 150);
                                }
                              }}
                              placeholder={getPlaceholder()}
                              min={steps[currentStep]?.isDate ? getMinDate() : undefined}
                              className="w-full border-2 border-pink-200/60 rounded-xl sm:rounded-2xl px-3 py-2 sm:px-4 sm:py-3 focus:outline-none focus:border-purple-400 focus:ring-2 sm:focus:ring-4 focus:ring-purple-100 transition-all duration-300 text-xs sm:text-sm bg-white/80 backdrop-blur-sm shadow-md placeholder-gray-400"
                              onKeyPress={(e) => {
                                if (e.key === 'Enter') {
                                  if (showOtherInput) {
                                    handleOtherInputSubmit();
                                  } else {
                                    handleInputSubmit();
                                  }
                                }
                              }}
                              onBlur={(e) => {
                                // For date inputs, also capture the value on blur if not already submitted
                                if (steps[currentStep]?.isDate && e.target.value && !inputValue) {
                                  console.log('Date input blur with value:', e.target.value);
                                  setInputValue(e.target.value);
                                }
                              }}
                            />
                            {steps[currentStep]?.optional && (
                              <span className="absolute right-2 sm:right-3 top-1/2 transform -translate-y-1/2 text-[10px] sm:text-xs text-purple-400 font-medium">
                                Optional
                              </span>
                            )}
                          </div>
                          <button
                            onClick={
                              showOtherInput
                                ? handleOtherInputSubmit
                                : handleInputSubmit
                            }
                            disabled={steps[currentStep]?.isDate && !inputValue.trim()}
                            className="bg-gradient-to-r from-pink-500 to-purple-500 text-white p-2 sm:p-3 rounded-xl sm:rounded-2xl hover:from-pink-600 hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-purple-500/25 transform hover:scale-105 active:scale-95 group"
                          >
                            <Send className="w-3 h-3 sm:w-4 sm:h-4 group-hover:translate-x-0.5 transition-transform duration-200" />
                          </button>
                        </div>

                        {showOtherInput && (
                          <button
                            onClick={() => {
                              setShowOtherInput(false);
                              setInputValue('');
                            }}
                            className="mt-2 sm:mt-3 text-[10px] sm:text-xs text-gray-500 hover:text-purple-600 transition-colors font-medium flex items-center space-x-1"
                          >
                            <ChevronLeft className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            <span>Back to options</span>
                          </button>
                        )}
                        
                        {/* Special note for date fields */}
                        {steps[currentStep]?.isDate && (
                          <div className="ml-8 sm:ml-16 mt-2 sm:mt-3">
                            <p className="text-[10px] sm:text-xs text-gray-500 font-medium">
                              📅 Please select your preferred pickup date
                            </p>
                          </div>
                        )}
                      </div>
                    ) : null}

                    {/* Enhanced Back Button */}
                    {(currentStep > 0 || (currentStep === 0 && productType)) && !showOtherInput && (
                      <div className="ml-8 sm:ml-16 mt-3 sm:mt-4">
                        <button
                          onClick={goBack}
                          className="flex items-center space-x-1 sm:space-x-2 text-gray-500 hover:text-purple-600 transition-colors text-xs sm:text-sm font-medium group"
                        >
                          <ChevronLeft className="w-3 h-3 sm:w-4 sm:h-4 group-hover:-translate-x-1 transition-transform duration-200" />
                          <span>
                            {currentStep === 0 ? 'Back to product selection' : 'Back to previous question'}
                          </span>
                        </button>
                      </div>
                    )}
                    
                    {/* Debug info for date fields */}
                    {steps[currentStep]?.isDate && (
                      <div className="ml-8 sm:ml-16 mt-2 text-[8px] text-gray-400">
                        Current value: {inputValue || 'None'} | Field: {steps[currentStep]?.field}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Enhanced Progress Bar */}
            {currentStep >= 0 && steps.length > 0 && (
              <div className="p-3 sm:p-6 bg-gradient-to-r from-gray-50 to-white border-t border-gray-200/50">
                <div className="flex items-center justify-between text-xs sm:text-sm text-gray-600 mb-2 sm:mb-3">
                  <span className="font-semibold">
                    Step {currentStep + 1} of {steps.length}
                  </span>
                  <span className="font-bold text-purple-600">
                    {Math.round(((currentStep + 1) / steps.length) * 100)}%
                  </span>
                </div>
                <div className="relative bg-gray-200 rounded-full h-2 sm:h-3 overflow-hidden shadow-inner">
                  <div
                    className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 h-2 sm:h-3 rounded-full transition-all duration-500 ease-out relative overflow-hidden"
                    style={{
                      width: `${((currentStep + 1) / steps.length) * 100}%`,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;