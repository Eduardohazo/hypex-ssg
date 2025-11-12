// templates/layout-home.js
import { renderPage } from '../base/base.js';
import fs from 'fs';

// Leer los datos de la página desde content/index.json
const pageData = JSON.parse(fs.readFileSync('./content/index.json', 'utf8'));

export default function layoutHome() {
  // Iterate over reviews in pageData and generate the review cards
  const reviewsHtml = pageData.reviews.map((review, index) => {
    return `
      <div class="reviews-carousel__review${index === 0 ? ' active' : ''}">
        <p class="reviews-carousel__review-name">${review.name} <span class="reviews-carousel__rating">${review.rating}</span></p>
        <p class="reviews-carousel__review-text">"${review.text}"</p>
      </div>
    `;
  }).join('');

  const body = `
    <section class="hero">
      <div class="hero__badge">● Crafting Unique Brand Identities</div>
      <h1 class="hero__title">UX / UI &amp; DEV</h1>
      <p class="hero__subtitle">
        Desarrollamos aplicaciones nativas y aplicaciones web,<br>
        Diseñamos interfaces ofreciendo una excelente experiencia de usuario.
      </p>
      <div class="hero__buttons">
        <button class="hero__button">Get Started Now</button>
        <button class="hero__button">See Projects</button>
      </div>
      <div class="hero__scroll--one">Scroll down</div>
      <a href="#services" class="factory__link" id="arrow-services">
            <i class="factory__arrow fas fa-arrow-down"></i>
      </a>
      <div class="hero__scroll--two">to see projects</div>
    </section>

    <section class="slider">
      <!-- First track -->
      <div class="slider__track">
        <div class="slider__item"><img src="./assets/public/images/figma_logo.webp" alt="Figma"></div>
        <div class="slider__item"><img src="./assets/public/images/framer_logo.webp" alt="Framer"></div>
        <div class="slider__item"><img src="./assets/public/images/node_logo.webp" alt="Node.js"></div>
        <div class="slider__item"><img src="./assets/public/images/react_logo.webp" alt="React"></div>
        <div class="slider__item"><img src="./assets/public/images/figma_logo.webp" alt="Figma"></div>
        <div class="slider__item"><img src="./assets/public/images/framer_logo.webp" alt="Framer"></div>
        <div class="slider__item"><img src="./assets/public/images/node_logo.webp" alt="Node.js"></div>
        <div class="slider__item"><img src="./assets/public/images/react_logo.webp" alt="React"></div>
      </div>
    </section>

    <!-- About Us Section -->
    <div class="about-us-section">
      <!-- About Us Text -->
      <div class="about-us-section__about-us-text">
        <p>
          ${pageData.aboutUsSection.paragraphOne}
        </p>
        <p>
          ${pageData.aboutUsSection.paragraphTwo}
        </p>
        <p>
          ${pageData.aboutUsSection.paragraphThree}
        </p>
      </div>
      

      <!-- 3D Slider -->
      <div class="about-us-section__slider-3d-container">
          <div class="about-us-section__slider-3d-item">
            <img class="about-us-section__img" src="${pageData.slider.slidesImagesPaths[0]}" alt="Team">
          </div>
          <div class="about-us-section__slider-3d-item">
            <img class="about-us-section__img" src="${pageData.slider.slidesImagesPaths[1]}" alt="Team">
          </div>
          <div class="about-us-section__slider-3d-item">
            <img class="about-us-section__img" src="${pageData.slider.slidesImagesPaths[2]}" alt="Team">
          </div>
      </div>
    </div>

    <!-- Big Image Section -->

    <div class="big-image-section">
      <img decoding="auto" width="1200" height="2534" sizes="max(min(100vw - 36px, 1600px), 240px)" srcset="https://framerusercontent.com/images/vn20cRGXefE2iribkWHJiOxpK8.jpg?scale-down-to=2048&amp;width=1200&amp;height=2534 969w,https://framerusercontent.com/images/vn20cRGXefE2iribkWHJiOxpK8.jpg?width=1200&amp;height=2534 1200w" src="https://framerusercontent.com/images/vn20cRGXefE2iribkWHJiOxpK8.jpg?width=1200&amp;height=2534" alt="profile pic" draggable="false" style="display: block; width: 100%; height: 100%; border-radius: inherit; object-position: center center; object-fit: cover;">
    </div>


    <!-- Process Section -->
    <section class="process">
      <div class="process__container">

        <!-- Left image section -->
        <div class="process__preview">
          <img src="./assets/public/images/process_preview.webp" alt="Project preview" class="process__image">
        </div>

        <!-- Right content section -->
        <div class="process__content">
          <span class="process__tag">● Design process</span>
          <h2 class="process__title">Creative Process.</h2>
          <p class="process__subtitle">
            Tres pasos simples: descubrimos tu visión, presentamos la propuesta y arrancamos el proyecto.
          </p>

          <div class="process__actions">
            <a href="#" class="process__button process__button--primary">Book a Free Call</a>
            <a href="#" class="process__button process__button--secondary">See Projects</a>
          </div>

          <div class="process__steps">
            <div class="process__step">
              <span class="process__step-number">1</span>
              <h3 class="process__step-title">Vision in Action</h3>
              <p class="process__step-text">
                We explore your business, define objectives, and map out the scope of your vision.
              </p>
            </div>

            <div class="process__step">
              <span class="process__step-number">2</span>
              <h3 class="process__step-title">Proposal Presentation</h3>
              <p class="process__step-text">
                Easily submit your design requirements through our online portal, ensuring a seamless process where your vision is understood, refined, and brought to life with precision and creativity.
              </p>
            </div>

            <div class="process__step">
              <span class="process__step-number">3</span>
              <h3 class="process__step-title">Project Delivered</h3>
              <p class="process__step-text">
                As a dedicated freelancer, I ensure your project is completed with precision and delivered
                within 2–3 days. You can count on fast project turnarounds for quality, long-term vision
                execution and beyond expectations.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>


    <!-- Our Services -->
    <section id="services" class="services-section">
      <div class="services-section__services-container">
        <h2 class="services-section__services-title">Our Services</h2>

        <div class="services-grid">
          <!-- Business Websites -->
          <div class="services-grid__service-card">
            <h3>${pageData.services[0].title}</h3>
            <ul>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[0].bulllets[0]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[0].bulllets[1]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[0].bulllets[2]} reach.</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[0].bulllets[3]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[0].bulllets[4]}</li>
            </ul>
          </div>

          <!-- E-Commerce -->
          <div class="services-grid__service-card">
            <h3>${pageData.services[1].title}</h3>
            <ul>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[1].bulllets[0]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[1].bulllets[1]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[1].bulllets[2]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[1].bulllets[3]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[1].bulllets[4]}</li>
            </ul>
          </div>

          <!-- Landing Pages -->
          <div class="services-grid__service-card">
            <h3>${pageData.services[2].title}</h3>
            <ul>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[2].bulllets[0]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[2].bulllets[1]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[2].bulllets[2]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[2].bulllets[3]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[2].bulllets[4]}</li>
            </ul>
          </div>

          <!-- Portfolio -->
          <div class="services-grid__service-card">
            <h3>${pageData.services[3].title}</h3>
            <ul>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[3].bulllets[0]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[3].bulllets[1]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[3].bulllets[2]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[3].bulllets[3]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.services[3].bulllets[4]}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Reviews Section -->
    <div class="reviews-section">
      <div class="reviews-section__container">
        <h2 class="reviews-section__heading">What Our Clients Say</h2>
    
        <!-- Review Cards -->
        <div class="reviews-carousel">
          ${reviewsHtml}
        </div>
    
        <!-- Leave a Review Button -->
        <div class="reviews-section__review-button">
          <a class="reviews-section__review-anchorElement" href="#">Leave a Review</a>
        </div>
      </div>
    </div>

    <!-- Form -->
    <div class="layout-wrapper">
        <div class="banner-section">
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

        <div class="form-wrapper">
            <h2 class="form-title">Schedule Your Call</h2>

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
                            <i class="fas fa-calendar-day icon"></i> Choose Your Date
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
                            <i class="fas fa-clock icon"></i> Select Time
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
                            <i class="fas fa-user icon"></i> Contact Information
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
                        <h3 class="summary-title"><i class="fas fa-file-invoice icon"></i> Booking Summary</h3>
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
                        <button id="submitButton" type="submit" class="button-primary">Confirm <i class="fas fa-check-double"></i></button>
                    </div>
                </div>
            </form>
        </div>
    </div>
`;
  return renderPage({ title: pageData.title, body, postsCss: pageData.postsCss });
}
