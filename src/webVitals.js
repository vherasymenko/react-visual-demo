// Add this function in your App.js for production monitoring
export function reportWebVitals(metric) {
  // Send metrics to Analytics/Monitoring
  console.log(metric);

  // Example of sending to Google Analytics
  if (typeof gtag !== 'undefined') {
    gtag('event', metric.name, {
      value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value),
      event_category: 'Web Vitals',
      event_label: metric.id,
      non_interaction: true,
    });
  }
}