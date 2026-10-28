/*
# Update contact email, phone and WhatsApp link

Sets the public contact details to info@kfe.co.ke and +254184227781.
*/

UPDATE site_profile
SET
  email = 'info@kfe.co.ke',
  phone = '+254184227781',
  whatsapp_url = 'https://wa.me/254184227781',
  updated_at = now();
