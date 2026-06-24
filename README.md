"# SeaConnect Pvt Ltd." 


<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>SeaConnect – Get Job Without Agents</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
  <link rel="stylesheet" href="/css/style.css" />
</head>
<style>
.company-strip {
  overflow: hidden;
  position: relative;
}

/* MAIN MAGIC 👇 */
.logos__row {
  display: flex;
  gap: 30px;
  width: max-content;
  animation: scroll 20s linear infinite;

  /* fade left & right edges */
  -webkit-mask-image: linear-gradient(to right, transparent, black 80px, black calc(100% - 70px), transparent);
  mask-image: linear-gradient(to right, transparent, black 80px, black calc(100% - 70px), transparent);
}
@keyframes scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}
</style>
<body>

  <!-- ===== Top bar ===== -->
  <div class="top-bar">
    <div class="container top-bar__inner">
      <div class="top-bar__left">
        <a href="mailto:info@seaconnect.com" class="top-link"><i class="fa-regular fa-envelope"></i><span>info@seaconnect.com</span></a>
        <a href="tel:+911234567890" class="top-link"><i class="fa-solid fa-phone"></i><span>+91 99677 29871</span></a>
      </div>
      <div class="top-bar__right">
        <a href="#" class="top-link">Login</a>
        <a href="#" class="btn btn--primary btn--sm">Register</a>
      </div>
    </div>
  </div>

  <!-- ===== Navbar ===== -->
  <header class="navbar">
    <div class="container navbar__inner">
      <a href="#" class="brand">
        <span class="brand__icon"><i class="fa-solid fa-anchor"></i></span>
        <span class="brand__text">
          <span class="brand__name"><span class="brand__name--dark">Sea</span><span class="brand__name--blue">Connect</span></span>
          <span class="brand__tag">Solutions Pvt. Ltd.</span>
        </span>
      </a>
      <nav class="nav">
        <a href="#" class="is-active">Home</a>
        <a href="#how">How It Works</a>
        <a href="#features">Features</a>
        <a href="#pricing">Pricing</a>
        <a href="#companies">Companies</a>
        <!-- <a href="testimonial.html">Testimonials</a> -->
        <!-- <a href="contact.html">Contact</a> -->
      </nav>
    </div>
  </header>

  <!-- ===== Hero ===== -->
  <section class="hero">
    <div class="hero__bg">
      <img src="https://images.pexels.com/photos/9806482/pexels-photo-9806482.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=1600" alt="" />
      <div class="hero__bg-overlay"></div>
    </div>
    <div class="container hero__inner">
      <div class="hero__copy">
        <span class="pill"><i class="fa-solid fa-star"></i> #1 Platform for Seafarers</span>
        <h1>
          Get Job Without Agents<br/>
          Send Your Resume to<br/>
          <span class="hero__highlight">6000+ Shipping Companies</span><br/>
          Instantly
        </h1>
        <p>
          No middlemen. No extra charges.<br/>
          Direct hiring from top shipping companies worldwide.
        </p>
        <div class="hero__ctas">
          <a href="#" class="btn btn--primary btn--lg">Upload Resume <i class="fa-solid fa-arrow-up-from-bracket"></i></a>
          <a href="#" class="btn btn--ghost btn--lg">Get Started Free <i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div class="hero__trust">
          <i class="fa-solid fa-star"></i> Trusted by 50,000+ seafarers worldwide
        </div>
      </div>
    </div>

    <!-- Floating feature bar -->
    <div class="feature-bar-wrap">
      <div class="container">
        <div class="feature-bar">
          <div class="feature">
            <div class="feature__icon"><i class="fa-solid fa-shield-halved"></i></div>
            <div><div class="feature__title">100% Safe &amp; Secure</div><div class="feature__sub">Your data is confidential</div></div>
          </div>
          <div class="feature">
            <div class="feature__icon"><i class="fa-regular fa-envelope"></i></div>
            <div><div class="feature__title">Verified Companies</div><div class="feature__sub">Only genuine company emails</div></div>
          </div>
          <div class="feature">
            <div class="feature__icon"><i class="fa-solid fa-envelope-open-text"></i></div>
            <div><div class="feature__title">No Spam</div><div class="feature__sub">Smart email delivery system</div></div>
          </div>
          <div class="feature">
            <div class="feature__icon"><i class="fa-regular fa-clock"></i></div>
            <div><div class="feature__title">Quick Support</div><div class="feature__sub">24/7 customer support</div></div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== Numbers ===== -->
  <section class="numbers">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Our Reach Worldwide</span>
        <h2>Numbers That Build Trust</h2>
      </div>
      <div class="numbers__grid">
        <div class="num-card">
          <div class="num-card__icon"><i class="fa-regular fa-building"></i></div>
          <div class="num-card__value">6000+</div>
          <div class="num-card__label">Shipping Companies</div>
          <div class="num-card__sub">Verified &amp; Active</div>
        </div>
        <div class="num-card">
          <div class="num-card__icon"><i class="fa-regular fa-paper-plane"></i></div>
          <div class="num-card__value">10M+</div>
          <div class="num-card__label">Emails Sent</div>
          <div class="num-card__sub">Successfully Delivered</div>
        </div>
        <div class="num-card">
          <div class="num-card__icon"><i class="fa-solid fa-users"></i></div>
          <div class="num-card__value">50,000+</div>
          <div class="num-card__label">Seafarers Helped</div>
          <div class="num-card__sub">Find Jobs Faster</div>
        </div>
        <div class="num-card">
          <div class="num-card__icon num-card__icon--gold"><i class="fa-solid fa-trophy"></i></div>
          <div class="num-card__value">90%</div>
          <div class="num-card__label">Success Rate</div>
          <div class="num-card__sub">Getting Job Calls</div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== Company logos ===== -->
   
  <section class=" company-strip" id="companies">
    <div class="container">
      <h3 class="company-strip__title">Some of the Companies We Work With</h3>
      <div class="logos__row">
        <!-- <div class="logo logo--maersk"><span class="logo__star">✱</span> <span>MAERSK</span></div> -->
         <span><img src="https://blogs.tarangya.com/content/images/2025/12/image-1.png" alt="maersk" width="150px"></span>
                  <span><img src="https://blogs.tarangya.com/content/images/2025/12/image-9.png" alt="msk" width="100px"></span>
         <span><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIgJ5jomxKDeG-e3c7vkaTdPRSLpZ6woMfhqnYhBkhUNo5sAldLh6yK8tX&s=10" alt="anglo" width="150px"></span>

         <!-- <div class="logo logo--cosco">
          <span class="logo__cosco-main">COSCO</span>
          <span class="logo__cosco-sub">SHIPPING</span>
        </div> -->

         <span><img src="https://blogs.tarangya.com/content/images/2025/12/image-6.png" alt="cosco" width="150px"></span>
        <div class="logo logo--evergreen">
          <span class="logo__leaf"><i class="fa-solid fa-leaf"></i></span>
          <span>EVERGREEN</span>
        </div>
        <div class="logo logo--cma"><img src="https://blogs.tarangya.com/content/images/2025/12/image-3.png" alt="cma" width="100px"/></div>
        <div class="logo logo--hapag"><span class="logo__hapag-mark">«</span> Hapag-Lloyd</div>
        <div class="logo logo--one">
          <span class="logo__one-main">ONE</span>
          <span class="logo__one-sub">OCEAN NETWORK EXPRESS</span>
        </div>
        <span class="logo__one-mark"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwWWUE3djmzL8T58gZlux-QTfl5he-MB4iyTzuifYKfA&s" width="100px"/></span>
        <span class="logo__one-mark"><img src="https://www.vrmaritime.net/images/logo_f.png" width="100px"/></span>
        <span class="logo__one-mark"><img src="https://caspiaship.com/images/caspia/logo/logo.png" width="150px"/></span>
        <!-- <span class="logo__one-mark"><img src="https://gcaptain.com/wp-content/uploads/2012/07/torm_logo_2.gif" alt="torm" width="100px"/></span> -->
                      
                      
    </div>
      <div class="logos__dots">
        <span class="dot dot--active"></span><span class="dot"></span><span class="dot"></span>
      </div>
    </div>
  </section>

  <!-- ===== How it works ===== -->
  <section class="how" id="how">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">How It Works</span>
        <h2>Get Your Dream Job in 3 Simple Steps</h2>
      </div>
      <div class="how__grid">
        <div class="step-card">
          <div class="step__num">1</div>
          <div class="step__icon"><i class="fa-regular fa-file-lines"></i></div>
          <h3>Fill Details / Upload Resume</h3>
          <p>Fill your details or upload your existing resume. Our system will optimize it for better reach.</p>
        </div>
        <div class="step-arrow"><i class="fa-solid fa-arrow-right-long"></i></div>
        <div class="step-card">
          <div class="step__num">2</div>
          <div class="step__icon"><i class="fa-regular fa-paper-plane"></i></div>
          <h3>We Send to Companies</h3>
          <p>We send your resume to 6000+ verified shipping companies through our smart system.</p>
        </div>
        <div class="step-arrow"><i class="fa-solid fa-arrow-right-long"></i></div>
        <div class="step-card">
          <div class="step__num">3</div>
          <div class="step__icon"><i class="fa-solid fa-phone-volume"></i></div>
          <h3>Get Calls Directly</h3>
          <p>Companies review your profile and call you directly for interviews.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== Features ===== -->
  <section class="features" id="features">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Why Choose SeaConnect?</span>
        <h2>Powerful Features for Seafarers</h2>
      </div>
      <div class="features__grid">
        <div class="feat-card">
          <div class="feat-card__icon"><i class="fa-regular fa-file-lines"></i></div>
          <h4>Resume Builder</h4>
          <p>Create a professional maritime resume in minutes with our smart resume builder.</p>
        </div>
        <div class="feat-card">
          <div class="feat-card__icon"><i class="fa-regular fa-paper-plane"></i></div>
          <h4>Bulk Email Sending</h4>
          <p>We send your resume to thousands of companies instantly. Save time and get more reach.</p>
        </div>
        <div class="feat-card">
          <div class="feat-card__icon"><i class="fa-solid fa-circle-check"></i></div>
          <h4>Verified Database</h4>
          <p>Access to 6000+ verified RPSL and ITF shipping companies worldwide.</p>
        </div>
        <div class="feat-card">
          <div class="feat-card__icon"><i class="fa-solid fa-chart-line"></i></div>
          <h4>Email Tracking</h4>
          <p>Track your email status, opens, and responses in your personal dashboard.</p>
        </div>
        <div class="feat-card">
          <div class="feat-card__icon"><i class="fa-regular fa-file-pen"></i></div>
          <h4>Cover Letter</h4>
          <p>Auto-generated professional cover letters for each company category.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- ===== Pricing ===== -->
  <section class="pricing" id="pricing">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">Simple Pricing Plans</span>
        <h2>Choose Your Plan</h2>
      </div>
      <div class="pricing__grid">
        <div class="plan">
          <h4 class="plan__name">Free Plan</h4>
          <div class="plan__price"><span class="plan__currency">₹</span><span class="plan__amount">0</span><span class="plan__period">/ One Time</span></div>
          <ul class="plan__features">
            <li><i class="fa-solid fa-check"></i> Send to 50 Companies</li>
            <li><i class="fa-solid fa-check"></i> Basic Email Support</li>
            <li><i class="fa-solid fa-check"></i> Standard Processing</li>
          </ul>
          <a href="#" class="plan__btn">Get Started Free</a>
        </div>

        <div class="plan plan--popular">
          <span class="plan__badge">Popular</span>
          <h4 class="plan__name">India Plan</h4>
          <div class="plan__price"><span class="plan__currency">₹</span><span class="plan__amount">499</span><span class="plan__period">/ One Time</span></div>
          <ul class="plan__features">
            <li><i class="fa-solid fa-circle-check"></i> Send to 1000+ Indian Companies</li>
            <li><i class="fa-solid fa-circle-check"></i> Resume Optimization</li>
            <li><i class="fa-solid fa-circle-check"></i> Email Tracking</li>
            <li><i class="fa-solid fa-circle-check"></i> Priority Processing</li>
            <li><i class="fa-solid fa-circle-check"></i> Email Support</li>
          </ul>
          <a href="#" class="plan__btn plan__btn--solid">Choose India Plan</a>
        </div>

        <div class="plan">
          <h4 class="plan__name">International Plan</h4>
          <div class="plan__price"><span class="plan__currency">₹</span><span class="plan__amount">999</span><span class="plan__period">/ One Time</span></div>
          <ul class="plan__features">
            <li><i class="fa-solid fa-circle-check"></i> Send to 6000+ Global Companies</li>
            <li><i class="fa-solid fa-circle-check"></i> Resume Optimization</li>
            <li><i class="fa-solid fa-circle-check"></i> Email Tracking</li>
            <li><i class="fa-solid fa-circle-check"></i> Priority Processing</li>
            <li><i class="fa-solid fa-circle-check"></i> 24/7 Support</li>
          </ul>
          <a href="#" class="plan__btn">Choose International Plan</a>
        </div>
      </div>

      <div class="payments">
        <span class="payments__label"><i class="fa-solid fa-lock"></i> Secure Payments</span>
        <span class="pay-method pay-method--visa">VISA</span>
        <span class="pay-method pay-method--mc">
          <span class="mc-dot mc-dot--red"></span>
          <span class="mc-dot mc-dot--yellow"></span>
        </span>
        <span class="pay-method pay-method--upi">UPI<span class="upi-pay">Pay</span></span>
        <span class="pay-method pay-method--rupay">RuPay&raquo;</span>
      </div>
    </div>
  </section>

  <!-- ===== Real stories ===== -->
  <section class="stories">
    <div class="container">
      <div class="section-head">
        <span class="eyebrow">What Seafarers Say</span>
        <h2>Real Stories, Real Success</h2>
      </div>
      <div class="stories__grid">
        <article class="story">
          <p class="story__text">&ldquo;I got a call from Maersk in just 12 days, SeaConnect is 100% trusted and genuine.&rdquo;</p>
          <div class="stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
          <div class="person">
            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?crop=entropy&cs=srgb&fm=jpg&w=120&h=120&fit=crop" alt="" />
            <div><div class="person__name">Rahul Sharma</div><div class="person__role">Deck Cadet</div></div>
          </div>
        </article>
        <article class="story">
          <p class="story__text">&ldquo;Best platform for genuine job seekers. Saved my 5 lakh rupees agent fee.&rdquo;</p>
          <div class="stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
          <div class="person">
            <img src="https://images.unsplash.com/photo-1629425733761-caae3b5f2e50?crop=entropy&cs=srgb&fm=jpg&w=120&h=120&fit=crop" alt="" />
            <div><div class="person__name">Amit Verma</div><div class="person__role">Engine Fitter</div></div>
          </div>
        </article>
        <article class="story">
          <p class="story__text">&ldquo;Very fast service and support team is very helpful. Got job in 18 days.&rdquo;</p>
          <div class="stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
          <div class="person">
            <img src="/img/images.pexels.com/photos/15073808/pexels-photo-15073808.jpeg" alt="" />
            <div><div class="person__name">Vikram Singh</div><div class="person__role">2nd Engineer</div></div>
          </div>
        </article>
        <article class="story">
          <p class="story__text">&ldquo;Emails are sent to real companies not fake. Got multiple interview calls.&rdquo;</p>
          <div class="stars"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
          <div class="person">
            <img src="https://images.pexels.com/photos/7580761/pexels-photo-7580761.jpeg?auto=compress&cs=tinysrgb&w=120&h=120&fit=crop" alt="" />
            <div><div class="person__name">Karan Mehta</div><div class="person__role">Chief Officer</div></div>
          </div>
        </article>
      </div>
      <div class="logos__dots">
        <span class="dot dot--active"></span><span class="dot"></span><span class="dot"></span>
      </div>
    </div>
  </section>

  <!-- ===== CTA ===== -->
  <section class="cta">
    <div class="cta__bg">
      <img src="https://images.pexels.com/photos/37828492/pexels-photo-37828492.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940" alt="" />
    </div>
    <div class="container cta__inner">
      <div>
        <h2>Ready to Start Your Journey?</h2>
        <p>Upload your resume now and get connected with thousands of shipping companies.</p>
      </div>
      <a href="#" class="btn btn--primary btn--lg">Upload Resume Now <i class="fa-solid fa-arrow-up-from-bracket"></i></a>
    </div>
  </section>

  <!-- ===== Footer ===== -->
  <footer class="footer" id="contact">
    <div class="container footer__grid">
      <div class="footer__brand">
        <a href="#" class="brand brand--light">
          <span class="brand__icon"><i class="fa-solid fa-anchor"></i></span>
          <span class="brand__text">
            <span class="brand__name"><span style="color:#fff">Sea</span><span style="color:#4D8BFF">Connect</span></span>
            <span class="brand__tag" style="color:#9BB4D9">Solutions Pvt. Ltd.</span>
          </span>
        </a>
        <p class="footer__desc">Connecting seafarers directly with shipping companies worldwide. No agents. No extra charges. Just genuine job opportunities.</p>
        <div class="socials">
          <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#"><i class="fa-brands fa-instagram"></i></a>
          <a href="#"><i class="fa-brands fa-linkedin-in"></i></a>
          <a href="#"><i class="fa-brands fa-youtube"></i></a>
        </div>
      </div>
      <div class="footer__col">
        <h4>Quick Links</h4>
        <ul>
          <li><a href="#">Home</a></li>
          <li><a href="#how">How It Works</a></li>
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#companies">Companies</a></li>
          <li><a href="site.html">Testimonials</a></li>
          <li><a href="#contact">Contact Us</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h4>For Seafarers</h4>
        <ul>
          <li><a href="#">Upload Resume</a></li>
          <li><a href="#">Resume Builder</a></li>
          <li><a href="#">Email Tracking</a></li>
          <li><a href="#">FAQ</a></li>
          <li><a href="#">Support</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h4>Company</h4>
        <ul>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms &amp; Conditions</a></li>
          <li><a href="#">Refund Policy</a></li>
        </ul>
      </div>
      <div class="footer__col">
        <h4>Contact Us</h4>
        <ul class="contact-list">
          <li><i class="fa-solid fa-phone"></i> +91 99677 29871</li>
          <li><i class="fa-regular fa-envelope"></i> info@seaconnect.com</li>
          <li><i class="fa-regular fa-clock"></i> Mon - Sat: 9:00 AM - 7:00 PM<br/><span class="contact-list__sub">Sunday: Closed</span></li>
          <li><i class="fa-solid fa-location-dot"></i> Mumbai, Maharashtra, India</li>
        </ul>
      </div>
    </div>
    <div class="footer__bottom">&copy; 2024 SeaConnect Solutions Pvt. Ltd. All Rights Reserved.</div>
  </footer>
</body>
</html>
