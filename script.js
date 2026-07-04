function sendWhatsAppOrder(event) {
    event.preventDefault();
    const flavor = document.getElementById('flavor').value;
    const weight = document.getElementById('weight').value;
    const notes = document.getElementById('notes').value || 'None';
    
    // Generate clean plain-text dispatch string
    const message = `Hello Bake & Bite Jodhpur! I would like to inquire about a custom cake design:\n\n🍰 Flavor Base: ${flavor}\n⚖️ Weight: ${weight}\n📝 Custom Request Notes: ${notes}`;
    
    // Format for WhatsApp API URL string injection
    const encodedText = encodeURIComponent(message);
    window.open(`https://wa.me/919999999999?text=${encodedText}`, '_blank'); 
    // Replace '919999999999' with the official storefront WhatsApp number.
}
