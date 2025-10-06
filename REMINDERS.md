# 🔍 Testing & Security Checklist

- \*\*\* Remind me when is a good time to switch to an Expo Development build as opposed to Expo go server!

## 📱 Device Testing Required

### Cross-Device Compatibility

- [ ] Test on real iPhones (various sizes: SE, 14, 15 Pro Max)
- [ ] Test different orientations (portrait/landscape)
- [ ] Verify touch targets ≥48dp on small screens
- [ ] Test color contrast on various brightness settings

### Performance Testing

- [ ] Test app performance with larger property datasets (500+ properties)
- [ ] Verify map performance with many markers
- [ ] Test search/filter responsiveness with large data

## 🔒 Security & Privacy

### Data Protection

- [ ] Ensure no hardcoded API keys or secrets in code
- [ ] Verify all network calls use HTTPS only
- [ ] Test that sensitive data uses Expo SecureStore (not AsyncStorage)
- [ ] Ensure no PII appears in debug logs or console outputs

### User Privacy

- [ ] Verify location permissions are properly requested
- [ ] Test that user data is not tracked without consent
- [ ] Ensure image caching doesn't store sensitive user data

## ♿ Accessibility Testing

### Screen Reader Support

- [ ] Test with iOS VoiceOver enabled
- [ ] Verify all interactive elements have proper accessibility labels
- [ ] Test navigation flow with voice control

### Internationalization

- [ ] Test RTL language support (Arabic/Hebrew)
- [ ] Verify UI doesn't break with longer translated text

## 🚀 Pre-Production Checklist

### Final Validation

- [ ] Test on production-like data volumes
- [ ] Verify app works offline (graceful degradation)
- [ ] Test error handling for network failures
- [ ] Ensure app launches quickly on older devices

---

**Priority**: High (Required before production release)
