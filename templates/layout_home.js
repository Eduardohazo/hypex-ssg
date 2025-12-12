// templates/layout-home.js
import { renderPage } from "../base/base.js";
import fs from "fs";

// Leer los datos de la página desde content/index.json
const pageData = JSON.parse(fs.readFileSync("./content/index.json", "utf8"));

export default function layoutHome() {
  // Iterate over reviews in pageData and generate the review cards
  const reviewsHtml = pageData.reviews
    .map((review, index) => {
      return `
      <div class="reviews-carousel__review${index === 0 ? " active" : ""}">
        <p class="reviews-carousel__review-name">${
          review.name
        } <span class="reviews-carousel__rating">${review.rating}</span></p>
        <p class="reviews-carousel__review-text">"${review.text}"</p>
      </div>
    `;
    })
    .join("");

  const body = `
    <section class="hero">
      <div class="hero__badge">● quality confort trend</div>
      <h1 class="hero__title">FLIP FLOPS</h1>
      <p class="hero__subtitle">
        Ember Flip Flops – Lightweight, comfy, and slip-resistant, perfect for everyday wear and effortless summer style.
      </p>
      <div class="hero__buttons">
        <button class="hero__button">Shop</button>
        <button class="hero__button">Our Products</button>
      </div>
      <div class="hero__scroll--one">Scroll down</div>
      <a href="#categories" class="factory__link" id="arrow-categories">
            <i class="factory__arrow fas fa-arrow-down"></i>
      </a>
      <div class="hero__scroll--two">to see more</div>
    </section>

    <section class="slider">
      <!-- First track -->
      <div class="slider__track">
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
        <div class="slider__item"><img src="./assets/public/images/p1.png" alt=""></div>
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
      <img 
        decoding="auto" 
        width="1200" 
        height="2534" 
        sizes="max(min(100vw - 36px, 1600px), 240px)" 
        srcset="./assets/public/images/fondo-oficial.png 1200w" 
        src="./assets/public/images/fondo-oficial.png" 
        alt="profile pic" 
        draggable="false" 
        style="display: block; width: 100%; height: 100%; border-radius: inherit; object-position: center center; object-fit: cover;"
      >
    </div>

    <!-- Process Section -->
    <section class="process">
      <div class="process__container">
    
        <!-- Left image section -->
        <div class="process__preview">
          <img src="./assets/public/images/paralax-fondo.png" alt="Project preview" class="process__image">
        </div>
    
        <!-- Right content section -->
        <div class="process__content">
          <span class="process__tag">● Production Process</span>
          <h2 class="process__title">Flip Flops Creation</h2>
          <p class="process__subtitle">
            Three simple steps: select quality materials, assemble with care, and deliver the finished product.
          </p>
    
          <div class="process__actions">
            <a href="#" class="process__button process__button--primary">Shop Now</a>
            <a href="#" class="process__button process__button--secondary">See Collection</a>
          </div>
    
          <div class="process__steps">
            <div class="process__step">
              <span class="process__step-number">1</span>
              <h3 class="process__step-title">Material Selection</h3>
              <p class="process__step-text">
                We carefully choose high-quality rubber, foam, and straps to ensure durability, comfort, and style in every pair of flip flops.
              </p>
            </div>
    
            <div class="process__step">
              <span class="process__step-number">2</span>
              <h3 class="process__step-title">Assembly & Crafting</h3>
              <p class="process__step-text">
                The soles and straps are precision-cut and assembled, combining craftsmanship and modern techniques to create comfortable, long-lasting flip flops.
              </p>
            </div>
    
            <div class="process__step">
              <span class="process__step-number">3</span>
              <h3 class="process__step-title">Quality Check & Delivery</h3>
              <p class="process__step-text">
                Each flip flop undergoes strict quality control to ensure perfect fit, comfort, and finish before being packaged and shipped to our customers.
              </p>
            </div>
          </div>
        </div>
    
      </div>
    </section>


    

    <!-- Our categories -->
    <section id="categories" class="categories-section">
      <div class="categories-section__categories-container">
        <h2 class="categories-section__categories-title">Our categories</h2>

        <div class="categories-grid">
          <!-- Business Websites -->
          <div class="categories-grid__category-card">
            <h3>${pageData.categories[0].title}</h3>
            <ul>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[0].bulllets[0]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[0].bulllets[1]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[0].bulllets[2]} reach.</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[0].bulllets[3]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[0].bulllets[4]}</li>
            </ul>
          </div>

          <!-- E-Commerce -->
          <div class="categories-grid__category-card">
            <h3>${pageData.categories[1].title}</h3>
            <ul>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[1].bulllets[0]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[1].bulllets[1]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[1].bulllets[2]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[1].bulllets[3]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[1].bulllets[4]}</li>
            </ul>
          </div>

          <!-- Landing Pages -->
          <div class="categories-grid__category-card">
            <h3>${pageData.categories[2].title}</h3>
            <ul>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[2].bulllets[0]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[2].bulllets[1]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[2].bulllets[2]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[2].bulllets[3]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[2].bulllets[4]}</li>
            </ul>
          </div>

          <!-- Portfolio -->
          <div class="categories-grid__category-card">
            <h3>${pageData.categories[3].title}</h3>
            <ul>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[3].bulllets[0]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[3].bulllets[1]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[3].bulllets[2]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[3].bulllets[3]}</li>
              <li><i class="fas fa-check-circle green"></i>${pageData.categories[3].bulllets[4]}</li>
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
  return renderPage({
    title: pageData.title,
    body,
    page: "index"
  });
}
