document.getElementById('quoteForm').addEventListener('submit',function(e){
  e.preventDefault();
  const value=id=>document.getElementById(id).value.trim();
  const subject=`Free estimate request - ${value('name')}`;
  const body=[
    'Hello H&L Pool Service,',
    '',
    'I would like a free estimate.',
    '',
    `Name: ${value('name')}`,
    `Email: ${value('email')}`,
    `Phone: ${value('phone')}`,
    `ZIP code: ${value('zip')}`,
    `Service needed: ${value('service')}`,
    '',
    'Message:',
    value('message')
  ].join('\n');
  location.href=`mailto:hylpoolservicellc@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});