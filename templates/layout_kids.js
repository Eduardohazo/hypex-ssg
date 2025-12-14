// templates/layout-contact.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

// Leer los datos de la página desde content/contact.json
const pageData = JSON.parse(fs.readFileSync('./content/kids.json', 'utf8'));

export default function layoutKids() {
  const body = `
    <div class="about-us-section">
      <!-- About Us Text -->
      <div class="about-us-section__about-us-text">
        <p>
          ${pageData.kidsSection.paragraphOne}
        </p>
        <p>
          ${pageData.kidsSection.paragraphTwo}
        </p>
        <p>
          ${pageData.kidsSection.paragraphThree}
        </p>
      </div>

      <!-- 3D Slider -->
      <div class="about-us-section__slider-3d-container">
          <div class="about-us-section__slider-3d-item">
            <img src="${pageData.slider.slidesImagesPaths[0]}" alt="Team">
          </div>
          <div class="about-us-section__slider-3d-item">
            <img src="${pageData.slider.slidesImagesPaths[1]}" alt="Team">
          </div>
          <div class="about-us-section__slider-3d-item">
            <img src="${pageData.slider.slidesImagesPaths[2]}" alt="Team">
          </div>
      </div>
    </div>

    <section class="products-section" id="products-section-kids">
        <h2>Kids</h2>
        <div class="products" id="kidsProducts"></div>
    </section>

    <div class="layout-wrapper">
        <div class="banner-section">
            <div class="banner-background"></div>
            <div class="banner-content">
                <div class="banner-label">
                    <span class="banner-text">Expert Consultation</span>
                </div>
                <h2 class="banner-heading">
                    Strategic Growth <br>
                    <span>Session</span><br>
                    <i class="fas fa-rocket ml-4"></i>
                </h2>
                <p class="banner-description">
                    Secure your competitive edge with a 1:1 strategy call featuring our top industry specialists.
                </p>
            </div>
        </div>

        <div class="banner-section">
            <div class="banner-background"></div>
            <div class="banner-content">
                <div class="banner-label">
                    <span class="banner-text">Product Inquiry</span>
                </div>
                <h2 class="banner-heading">
                    Learn More About <br>
                    <span>Ember Flip Flops</span><br>
                </h2>
                <p class="banner-description">
                    Have questions or need assistance? Connect with our team to find your perfect pair of Ember flip flops.
                </p>
            </div>
        </div>

        <div class="form-wrapper">
            <h2 class="form-title">Contact Us About Ember Flip Flops</h2>

            <!-- Progress Steps -->
            <div class="progress-wrapper">
                <div class="progress-bar" id="progress-bar"></div>
                <div class="step-indicator-wrapper">
                    <div class="step-indicator" id="step-1-indicator">1</div>
                    <div class="step-indicator" id="step-2-indicator">2</div>
                    <div class="step-indicator" id="step-3-indicator">3</div>
                    <div class="step-indicator" id="step-4-indicator">4</div>
                </div>
            </div>

            <form id="bookingForm" class="form-container">
                <!-- Step 1 -->
                <div class="step" id="step-1">
                    <div class="form-card">
                        <label class="form-label">
                            <i class="fas fa-calendar-day icon"></i> Preferred Contact Date
                        </label>
                        <input type="date" id="Date" name="date" class="form-input">
                    </div>
                    <p class="error-message error-message-hidden" id="error-Date">
                        <i class="fas fa-exclamation-triangle"></i>Please select a valid date
                    </p>
                    <button type="button" id="next1" class="button-primary">Continue to Time Selection <i class="fas fa-arrow-right"></i></button>
                </div>

                <!-- Step 2 -->
                <div class="step hidden" id="step-2">
                    <div class="form-card">
                        <label class="form-label">
                            <i class="fas fa-clock icon"></i> Preferred Contact Time
                        </label>
                        <input type="time" id="Hour" name="hour" class="form-input">
                    </div>
                    <p class="error-message error-message-hidden" id="error-Hour">
                        <i class="fas fa-exclamation-triangle"></i>Please select a valid hour
                    </p>
                    <div class="button-group">
                        <button type="button" id="prev2" class="button-secondary"><i class="fas fa-arrow-left"></i>Back</button>
                        <button type="button" id="next2" class="button-primary">Next <i class="fas fa-arrow-right"></i></button>
                    </div>
                </div>

                <!-- Step 3 -->
                <div class="step hidden" id="step-3">
                    <div class="form-card">
                        <label class="form-label">
                            <i class="fas fa-user icon"></i> Your Contact Information
                        </label>
                        <input type="text" id="fullName" name="full_name" class="form-input" placeholder="John Doe">
                        <p class="error-message error-message-hidden" id="error-fullName"><i class="fas fa-exclamation-triangle"></i>Please enter your full name</p>

                        <input type="text" id="Phone" name="phone" class="form-input" placeholder="+1 (555) 123-4567">
                        <p class="error-message error-message-hidden" id="error-Phone"><i class="fas fa-exclamation-triangle"></i>Please enter valid phone number</p>

                        <input type="email" id="Email" name="email" class="form-input" placeholder="john@example.com">
                        <p class="error-message error-message-hidden" id="error-Email"><i class="fas fa-exclamation-triangle"></i>Please enter valid email</p>
                    </div>
                    <div class="button-group">
                        <button type="button" id="prev3" class="button-secondary"><i class="fas fa-arrow-left"></i>Back</button>
                        <button type="button" id="next3" class="button-primary">Review <i class="fas fa-check-circle"></i></button>
                    </div>
                </div>

                <!-- Step 4 -->
                <div class="step hidden" id="step-4">
                    <div class="form-card">
                        <h3 class="summary-title"><i class="fas fa-file-invoice icon"></i> Contact Summary</h3>
                        <div class="summary-content">
                            <div class="summary-item"><span>Name:</span><span id="summary-fullName"></span></div>
                            <div class="summary-item"><span>Date:</span><span id="summary-date"></span></div>
                            <div class="summary-item"><span>Time:</span><span id="summary-hour"></span></div>
                            <div class="summary-item"><span>Phone:</span><span id="summary-phone"></span></div>
                            <div class="summary-item"><span>Email:</span><span id="summary-email"></span></div>
                        </div>
                    </div>
                    <div class="button-group">
                        <button type="button" id="prev4" class="button-secondary"><i class="fas fa-arrow-left"></i>Back</button>
                        <button id="submitButton" type="submit" class="button-primary">Submit Inquiry <i class="fas fa-check-double"></i></button>
                    </div>
                </div>
            </form>
        </div>
    </div>
  `;
  return renderPage({ title: pageData.title, body, page: "kids" });
}
