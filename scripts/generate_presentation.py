import os
import pptx
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

def create_quickbite_presentation():
    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank_layout = prs.slide_layouts[6] # Blank slide

    # Color Palette (Dark Tech Sleek Theme)
    BG_DARK = RGBColor(15, 23, 42)      # Slate 900
    CARD_BG = RGBColor(30, 41, 59)      # Slate 800
    BORDER_COLOR = RGBColor(51, 65, 85) # Slate 700
    ORANGE = RGBColor(255, 82, 0)       # QuickBite Brand Orange #FF5200
    EMERALD = RGBColor(16, 185, 129)    # Emerald 500
    WHITE = RGBColor(255, 255, 255)
    TEXT_MUTED = RGBColor(148, 163, 184)# Slate 400
    TEXT_BODY = RGBColor(226, 232, 240) # Slate 200

    ss_dir = os.path.abspath(r"c:\Users\Acer\Downloads\biscuit\ss")

    def add_background(slide, color=BG_DARK):
        bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(7.5))
        bg.fill.solid()
        bg.fill.fore_color.rgb = color
        bg.line.fill.background()
        return bg

    def add_header(slide, badge_text, title_text):
        # Category Badge
        badge = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(0.4), Inches(3.2), Inches(0.35))
        badge.fill.solid()
        badge.fill.fore_color.rgb = CARD_BG
        badge.line.color.rgb = ORANGE
        badge.line.width = Pt(1)
        tf_b = badge.text_frame
        tf_b.word_wrap = True
        p_b = tf_b.paragraphs[0]
        p_b.text = badge_text.upper()
        p_b.font.size = Pt(9.5)
        p_b.font.bold = True
        p_b.font.color.rgb = ORANGE
        p_b.alignment = PP_ALIGN.CENTER

        # Main Title
        tx_box = slide.shapes.add_textbox(Inches(0.8), Inches(0.75), Inches(11.7), Inches(0.6))
        tf = tx_box.text_frame
        tf.word_wrap = True
        p = tf.paragraphs[0]
        p.text = title_text
        p.font.size = Pt(22)
        p.font.bold = True
        p.font.color.rgb = WHITE

    def add_footer(slide, current_slide, total_slides=15):
        tx_box = slide.shapes.add_textbox(Inches(0.8), Inches(7.0), Inches(11.7), Inches(0.35))
        tf = tx_box.text_frame
        p = tf.paragraphs[0]
        p.text = f"QuickBite – Cloud-Native Food Delivery & DevOps Lifecycle  |  K.R. Mangalam University  |  Slide {current_slide} of {total_slides}"
        p.font.size = Pt(9)
        p.font.color.rgb = TEXT_MUTED

    def add_speaker_notes(slide, notes_text):
        notes_slide = slide.notes_slide
        text_frame = notes_slide.notes_text_frame
        text_frame.text = notes_text

    # ==========================================
    # SLIDE 1: TITLE SLIDE
    # ==========================================
    s1 = prs.slides.add_slide(blank_layout)
    add_background(s1, RGBColor(10, 15, 29))

    # Top Brand Ribbon
    ribbon = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.12))
    ribbon.fill.solid()
    ribbon.fill.fore_color.rgb = ORANGE
    ribbon.line.fill.background()

    # Project Title Box
    t_box = s1.shapes.add_textbox(Inches(1.0), Inches(1.5), Inches(11.3), Inches(3.0))
    tf1 = t_box.text_frame
    tf1.word_wrap = True

    p_badge = tf1.paragraphs[0]
    p_badge.text = "B.TECH CSE (AI & ML / DEVOPS) CAPSTONE ENGINEERING PROJECT"
    p_badge.font.size = Pt(12)
    p_badge.font.bold = True
    p_badge.font.color.rgb = ORANGE

    p_main = tf1.add_paragraph()
    p_main.text = "QuickBite: Cloud-Native Food Ordering & Delivery Platform"
    p_main.font.size = Pt(32)
    p_main.font.bold = True
    p_main.font.color.rgb = WHITE

    p_sub = tf1.add_paragraph()
    p_sub.text = "Architected for High Availability (AP Mode), Microservices, and End-to-End DevSecOps Automation"
    p_sub.font.size = Pt(16)
    p_sub.font.color.rgb = TEXT_MUTED

    # Bottom Details Grid
    c_card = s1.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(1.0), Inches(4.8), Inches(11.3), Inches(1.8))
    c_card.fill.solid()
    c_card.fill.fore_color.rgb = CARD_BG
    c_card.line.color.rgb = BORDER_COLOR
    c_card.line.width = Pt(1)

    tf_c = c_card.text_frame
    tf_c.word_wrap = True
    p_c1 = tf_c.paragraphs[0]
    p_c1.text = "STUDENT & INSTITUTIONAL CREDENTIALS"
    p_c1.font.size = Pt(11)
    p_c1.font.bold = True
    p_c1.font.color.rgb = ORANGE

    p_c2 = tf_c.add_paragraph()
    p_c2.text = "• Presenter: Anant Soni  |  Department of Computer Science & Engineering"
    p_c2.font.size = Pt(13)
    p_c2.font.color.rgb = TEXT_BODY

    p_c3 = tf_c.add_paragraph()
    p_c3.text = "• University: K.R. Mangalam University  |  Course: ENSP411 Theory & ENSP461 Lab Capstone"
    p_c3.font.size = Pt(13)
    p_c3.font.color.rgb = TEXT_BODY

    p_c4 = tf_c.add_paragraph()
    p_c4.text = "• Tech Stack: React 18, Node.js, Express, MongoDB, Docker, Kubernetes, Jenkins, Prometheus, Grafana, Trivy"
    p_c4.font.size = Pt(12)
    p_c4.font.color.rgb = EMERALD

    add_footer(s1, 1)
    add_speaker_notes(s1, "Good morning respected professors and evaluation panel. Today I am presenting QuickBite, an enterprise-grade cloud-native food ordering and delivery system designed and engineered to demonstrate the complete software engineering and modern DevOps lifecycle. This project covers all 5 core units of our B.Tech curriculum—from microservices architecture and containerization to CI/CD automation, SRE telemetry, and Kubernetes orchestration.")

    # ==========================================
    # SLIDE 2: PROBLEM STATEMENT & MOTIVATION
    # ==========================================
    s2 = prs.slides.add_slide(blank_layout)
    add_background(s2)
    add_header(s2, "EXECUTIVE SUMMARY", "Problem Statement & Cloud-Native Engineering Motivation")

    # Left Column: The Problem
    p_card = s2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(5.6), Inches(5.2))
    p_card.fill.solid()
    p_card.fill.fore_color.rgb = CARD_BG
    p_card.line.color.rgb = BORDER_COLOR
    tf_p = p_card.text_frame
    tf_p.word_wrap = True

    p1 = tf_p.paragraphs[0]
    p1.text = "Traditional Monolith Bottlenecks"
    p1.font.size = Pt(16)
    p1.font.bold = True
    p1.font.color.rgb = RGBColor(239, 68, 68) # Red

    bullets_p = [
        "Single Point of Failure (SPOF): A bug in billing or search crashes the entire application.",
        "Manual, High-Risk Releases: Deployments require downtime windows, causing revenue loss.",
        "Lack of Real-Time Multi-Tenant Isolation: Monolithic state causes cross-user cart and order leakage.",
        "Telemetry Blind Spots: No standardized metrics or automated health probes leading to delayed incident response.",
        "Resource Inefficiency: Cannot scale individual hot spots (e.g. food search) without replicating entire monolith."
    ]
    for b in bullets_p:
        p = tf_p.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12.5)
        p.font.color.rgb = TEXT_BODY

    # Right Column: The QuickBite Solution
    s_card = s2.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.5), Inches(5.7), Inches(5.2))
    s_card.fill.solid()
    s_card.fill.fore_color.rgb = CARD_BG
    s_card.line.color.rgb = BORDER_COLOR
    tf_s = s_card.text_frame
    tf_s.word_wrap = True

    s1_t = tf_s.paragraphs[0]
    s1_t.text = "The QuickBite Cloud-Native Solution"
    s1_t.font.size = Pt(16)
    s1_t.font.bold = True
    s1_t.font.color.rgb = EMERALD

    bullets_s = [
        "Microservices Architecture: Independent React SPA, Node.js API Gateway, and MongoDB persistence.",
        "Brewer's CAP Theorem AP Mode: Prioritizes Availability and Partition Tolerance with eventual consistency.",
        "Docker Multi-Stage Optimization: Alpine-based minimal image footprint (<60MB) for rapid spin-up.",
        "Automated CI/CD & DevSecOps: 10-stage Jenkins pipeline, GitHub Actions, SonarQube, and Trivy CVE scanning.",
        "Production SRE Telemetry: prom-client /metrics exposition, centralized Winston JSON logs, and K8s HPA auto-scaling."
    ]
    for b in bullets_s:
        p = tf_s.add_paragraph()
        p.text = "✔ " + b
        p.font.size = Pt(12.5)
        p.font.color.rgb = TEXT_BODY

    add_footer(s2, 2)
    add_speaker_notes(s2, "In commercial food platforms like Swiggy and Zomato, downtime directly translates into revenue loss and damaged customer trust. Monolithic apps suffer from single points of failure, slow deployments, and lack of horizontal elasticity. QuickBite solves this by adopting a cloud-native microservices architecture, enforcing Brewer's CAP AP mode, automated testing, container security scanning, and production telemetry.")

    # ==========================================
    # SLIDE 3: SYSTEM ARCHITECTURE & TOPOLOGY
    # ==========================================
    s3 = prs.slides.add_slide(blank_layout)
    add_background(s3)
    add_header(s3, "SYSTEM ARCHITECTURE", "Component Topology & End-to-End Request Flow")

    # Left Column: Descriptions
    arch_card = s3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(5.6), Inches(5.2))
    arch_card.fill.solid()
    arch_card.fill.fore_color.rgb = CARD_BG
    arch_card.line.color.rgb = BORDER_COLOR
    tf_a = arch_card.text_frame
    tf_a.word_wrap = True

    a_title = tf_a.paragraphs[0]
    a_title.text = "Architecture Highlights"
    a_title.font.size = Pt(16)
    a_title.font.bold = True
    a_title.font.color.rgb = ORANGE

    arch_bullets = [
        "Frontend Tier: React 18 SPA compiled via Vite and served via multi-stage Nginx Alpine on Port 3000.",
        "API Gateway & Microservice Tier: Node.js / Express asynchronous backend on Port 5000 with JWT authentication.",
        "Persistence Tier: MongoDB 7.0 database on Port 27017 with persistent named volumes and Mongoose strict models.",
        "Real-Time Event Layer: Bi-directional Socket.IO WebSockets broadcasting order lifecycle events.",
        "Observability Layer: prom-client collecting Prometheus metrics (/metrics) and Winston structured JSON logging."
    ]
    for b in arch_bullets:
        p = tf_a.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12.5)
        p.font.color.rgb = TEXT_BODY

    # Right Column: Visual Diagram / Flow representation
    diag_card = s3.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.5), Inches(5.7), Inches(5.2))
    diag_card.fill.solid()
    diag_card.fill.fore_color.rgb = RGBColor(10, 15, 29)
    diag_card.line.color.rgb = ORANGE
    tf_d = diag_card.text_frame
    tf_d.word_wrap = True

    d_title = tf_d.paragraphs[0]
    d_title.text = "3-Tier Microservices Flow"
    d_title.font.size = Pt(15)
    d_title.font.bold = True
    d_title.font.color.rgb = WHITE

    layers = [
        ("Client Layer (Port 3000)", "Customer Storefront + Admin Console\nSPA Router, Tailwind CSS, Lucide, Recharts"),
        ("API Gateway Layer (Port 5000)", "Express REST Endpoints, Socket.IO Server\nJWT Auth, Request Logger, Prom Metrics (/metrics)"),
        ("Data & Cache Layer (Port 27017)", "MongoDB 7.0 Multi-Collection Store\nUsers, Restaurants, Foods, Orders, Coupons"),
        ("CI/CD & Cloud Orchestration", "GitHub Actions, Jenkinsfile, Kubernetes Pods\nHPA Autoscaler (2-6 Pods), Argo Rollouts Canary")
    ]
    for name, desc in layers:
        p_n = tf_d.add_paragraph()
        p_n.text = "▶ " + name
        p_n.font.size = Pt(12)
        p_n.font.bold = True
        p_n.font.color.rgb = EMERALD
        p_d = tf_d.add_paragraph()
        p_d.text = desc
        p_d.font.size = Pt(10.5)
        p_d.font.color.rgb = TEXT_MUTED

    add_footer(s3, 3)
    add_speaker_notes(s3, "Here we see our high-level architecture. The client browser communicates with our Nginx-wrapped React single page application on port 3000. All REST calls and real-time Socket.IO events flow into the Node.js API Gateway on port 5000, which handles business logic, security authentication, and Prometheus metrics. The gateway persists data into an isolated MongoDB container using named volumes.")

    # ==========================================
    # SLIDE 4: CUSTOMER STOREFRONT (PHASE 1 & 2)
    # ==========================================
    s4 = prs.slides.add_slide(blank_layout)
    add_background(s4)
    add_header(s4, "PHASE 1 & 2: STOREFRONT", "Customer Storefront & Restaurant Catalog Discovery")

    # Left Column: Features
    c4 = s4.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(4.8), Inches(5.2))
    c4.fill.solid()
    c4.fill.fore_color.rgb = CARD_BG
    c4.line.color.rgb = BORDER_COLOR
    tf4 = c4.text_frame
    tf4.word_wrap = True

    t4 = tf4.paragraphs[0]
    t4.text = "Key Customer Features"
    t4.font.size = Pt(15)
    t4.font.bold = True
    t4.font.color.rgb = ORANGE

    b4 = [
        "Swiggy/Zomato UI Design: Signature #FF5200 brand orange, plus modern dark console tokens.",
        "Restaurant Catalog: Real-time restaurant discovery cards with ratings, delivery times, and pricing tags.",
        "Category Filters: 1-click filtering for Biryani, Pizzas, Burgers, Pure Veg, and Desserts.",
        "Dynamic Food Menu: Itemized categories, dietary tags, and interactive dish customizer."
    ]
    for b in b4:
        p = tf4.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_BODY

    # Right Column: Screenshot
    img_path1 = os.path.join(ss_dir, "01_customer_home.png")
    if os.path.exists(img_path1):
        s4.shapes.add_picture(img_path1, Inches(5.9), Inches(1.5), width=Inches(6.6))

    add_footer(s4, 4)
    add_speaker_notes(s4, "On the customer front, QuickBite provides an engaging, responsive interface inspired by industry leaders like Swiggy and Zomato. Customers can browse curated restaurant listings, filter by cuisine types, view delivery estimates, and explore restaurant menus. All images and restaurant data are dynamically driven by our REST API.")

    # ==========================================
    # SLIDE 5: CART DRAWER & BILLING ENGINE
    # ==========================================
    s5 = prs.slides.add_slide(blank_layout)
    add_background(s5)
    add_header(s5, "PHASE 2: CART & CHECKOUT", "Dynamic Shopping Cart & Promotional Coupon Engine")

    c5 = s5.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(4.8), Inches(5.2))
    c5.fill.solid()
    c5.fill.fore_color.rgb = CARD_BG
    c5.line.color.rgb = BORDER_COLOR
    tf5 = c5.text_frame
    tf5.word_wrap = True

    t5 = tf5.paragraphs[0]
    t5.text = "Cart & Billing Architecture"
    t5.font.size = Pt(15)
    t5.font.bold = True
    t5.font.color.rgb = ORANGE

    b5 = [
        "Sliding Cart Drawer: Smooth interactive drawer managing persistent cart state across navigation.",
        "Server-Side Price Validation: Independent bill recalculation preventing client-side price tampering.",
        "Itemized Bill Breakdown: Item total, 5% GST calculation, platform fee (₹5), and dynamic delivery charges.",
        "Coupon Engine: Live code validation for SWIGGY50, WELCOME20, and FREEDEL with min-order thresholds."
    ]
    for b in b5:
        p = tf5.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_BODY

    img_path4 = os.path.join(ss_dir, "04_cart_bill_breakdown.png")
    if os.path.exists(img_path4):
        s5.shapes.add_picture(img_path4, Inches(5.9), Inches(1.5), width=Inches(6.6))

    add_footer(s5, 5)
    add_speaker_notes(s5, "The shopping cart drawer provides a transparent and dynamic checkout experience. Crucially, as taught in software engineering security, price and tax computations are validated on the backend API gateway to ensure zero client-side tampering. The coupon engine supports promotional discounts like SWIGGY50 with instant recalculation.")

    # ==========================================
    # SLIDE 6: MULTI-TENANT ISOLATION
    # ==========================================
    s6 = prs.slides.add_slide(blank_layout)
    add_background(s6)
    add_header(s6, "PHASE 5: DATA PRIVACY", "Multi-Tenant Customer Isolation (User A vs User B)")

    c6 = s6.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(4.8), Inches(5.2))
    c6.fill.solid()
    c6.fill.fore_color.rgb = CARD_BG
    c6.line.color.rgb = BORDER_COLOR
    tf6 = c6.text_frame
    tf6.word_wrap = True

    t6 = tf6.paragraphs[0]
    t6.text = "Strict Tenant Separation"
    t6.font.size = Pt(15)
    t6.font.bold = True
    t6.font.color.rgb = ORANGE

    b6 = [
        "Swiggy/Zomato Multi-Tenancy: Customer A must never see Customer B's addresses, order history, or payment state.",
        "User A (Anurag Pandey): Non-veg Biryani enthusiast in Sector 65 Gurugram, Order QB-849201.",
        "User B (Priya Sharma): 100% Pure-Veg diner in Cyber City, Order QB-993411.",
        "1-Click Persona Switcher: Built into navbar and orders page for seamless live lab evaluation."
    ]
    for b in b6:
        p = tf6.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_BODY

    # Two screenshots side by side or stacked
    img_path5 = os.path.join(ss_dir, "05_user_a_orders.png")
    img_path6 = os.path.join(ss_dir, "06_user_b_orders.png")
    if os.path.exists(img_path5):
        s6.shapes.add_picture(img_path5, Inches(5.9), Inches(1.5), width=Inches(3.3))
    if os.path.exists(img_path6):
        s6.shapes.add_picture(img_path6, Inches(9.4), Inches(1.5), width=Inches(3.3))

    add_footer(s6, 6)
    add_speaker_notes(s6, "A core requirement from our lab teacher was demonstrating strict multi-user separation. In this slide, you see evidence of complete isolation: when logged in as Anurag, only his non-veg orders appear; switching to Priya Sharma shows only her pure-veg order. Our JWT auth middleware guarantees that neither user can leak data into the other's session.")

    # ==========================================
    # SLIDE 7: BREWER'S CAP THEOREM (AP MODE)
    # ==========================================
    s7 = prs.slides.add_slide(blank_layout)
    add_background(s7)
    add_header(s7, "DISTRIBUTED SYSTEMS THEORY", "Brewer's CAP Theorem: Why Food Delivery Uses AP Mode")

    c7 = s7.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(5.0), Inches(5.2))
    c7.fill.solid()
    c7.fill.fore_color.rgb = CARD_BG
    c7.line.color.rgb = BORDER_COLOR
    tf7 = c7.text_frame
    tf7.word_wrap = True

    t7 = tf7.paragraphs[0]
    t7.text = "CAP Theorem Architecture"
    t7.font.size = Pt(15)
    t7.font.bold = True
    t7.font.color.rgb = ORANGE

    b7 = [
        "Availability (A): Customers must never encounter a blocked screen or crashed cart, even during flash peak hours.",
        "Partition Tolerance (P): In modern cloud networks, network splits across availability zones are inevitable.",
        "Trade-off: Why NOT CP (Banking)? Banking demands strict consistency (blocking transactions during partitions). Food delivery prioritizes availability and optimistic cart reconciliation.",
        "Eventual Consistency: Order status updates are synchronized across nodes via Socket.IO events within milliseconds."
    ]
    for b in b7:
        p = tf7.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_BODY

    img_path7 = os.path.join(ss_dir, "07_cap_ap_modal.png")
    if os.path.exists(img_path7):
        s7.shapes.add_picture(img_path7, Inches(6.1), Inches(1.5), width=Inches(6.4))

    add_footer(s7, 7)
    add_speaker_notes(s7, "In distributed systems theory, Brewer's CAP theorem proves that a distributed data store can only guarantee two out of Consistency, Availability, and Partition Tolerance. In food ordering, an AP model with eventual consistency is mandatory. If a brief network partition occurs, the app does not lock the customer out; it maintains local cart state and reconciles order events asynchronously.")

    # ==========================================
    # SLIDE 8: ADMIN OPERATIONS & DISPATCHER
    # ==========================================
    s8 = prs.slides.add_slide(blank_layout)
    add_background(s8)
    add_header(s8, "PHASE 3: ADMIN CONSOLE", "Administrative Operations Dashboard & Real-Time Dispatcher")

    c8 = s8.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(4.8), Inches(5.2))
    c8.fill.solid()
    c8.fill.fore_color.rgb = CARD_BG
    c8.line.color.rgb = BORDER_COLOR
    tf8 = c8.text_frame
    tf8.word_wrap = True

    t8 = tf8.paragraphs[0]
    t8.text = "Operations Management"
    t8.font.size = Pt(15)
    t8.font.bold = True
    t8.font.color.rgb = ORANGE

    b8 = [
        "Executive Dashboard: Live GMV revenue counter, active order count, customer growth, and Recharts sales graphs.",
        "Live Dispatcher: Real-time order status transition (PLACED -> PREPARING -> OUT_FOR_DELIVERY -> DELIVERED).",
        "Instant WebSocket Broadcast: When Admin updates order status, Customer tracker moves immediately without refresh.",
        "Catalog Management: Instant restaurant menu toggling, out-of-stock switches, and coupon controls."
    ]
    for b in b8:
        p = tf8.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_BODY

    img_path8 = os.path.join(ss_dir, "08_admin_dashboard.png")
    if os.path.exists(img_path8):
        s8.shapes.add_picture(img_path8, Inches(5.9), Inches(1.5), width=Inches(6.6))

    add_footer(s8, 8)
    add_speaker_notes(s8, "The Admin Console acts as the command center for restaurant managers and delivery fleet dispatchers. Built with dark slate design tokens, it features live GMV metrics, order counts, and a real-time dispatcher. Updating any order state immediately pushes a Socket.IO event to the customer app.")

    # ==========================================
    # SLIDE 9: UNIT 3 - DOCKER CONTAINERIZATION
    # ==========================================
    s9 = prs.slides.add_slide(blank_layout)
    add_background(s9)
    add_header(s9, "UNIT 3: CONTAINERIZATION", "Docker Multi-Stage Builds & Docker Compose Orchestration")

    c9 = s9.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(4.8), Inches(5.2))
    c9.fill.solid()
    c9.fill.fore_color.rgb = CARD_BG
    c9.line.color.rgb = BORDER_COLOR
    tf9 = c9.text_frame
    tf9.word_wrap = True

    t9 = tf9.paragraphs[0]
    t9.text = "Docker Engineering Proof"
    t9.font.size = Pt(15)
    t9.font.bold = True
    t9.font.color.rgb = ORANGE

    b9 = [
        "Multi-Stage Dockerfiles: Frontend compiled with Node builder and deployed onto minimal Nginx Alpine (<60MB).",
        "Isolated Bridge Network: quickbite-net prevents direct public exposure of database ports.",
        "Health & Readiness Probes: Backend exposes /health and /ready with automated Docker health checks.",
        "Persistent Named Volumes: mongodb_data ensures zero data loss across container restart cycles."
    ]
    for b in b9:
        p = tf9.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_BODY

    img_path17 = os.path.join(ss_dir, "17_docker_desktop_stack.png")
    if os.path.exists(img_path17):
        s9.shapes.add_picture(img_path17, Inches(5.9), Inches(1.5), width=Inches(6.6))

    add_footer(s9, 9)
    add_speaker_notes(s9, "Unit 3 of our curriculum focuses on containerization. As demonstrated in our Docker Desktop verification screenshot, all 3 containers—frontend, backend, and MongoDB—are orchestrating seamlessly via Docker Compose. Multi-stage builds keep our image sizes minimal, while named volumes protect transactional data.")

    # ==========================================
    # SLIDE 10: UNIT 2 - CI/CD & DEVSECOPS
    # ==========================================
    s10 = prs.slides.add_slide(blank_layout)
    add_background(s10)
    add_header(s10, "UNIT 2: CI/CD PIPELINES", "Automated Jenkins Pipeline & GitHub Actions DevSecOps")

    c10 = s10.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(4.8), Inches(5.2))
    c10.fill.solid()
    c10.fill.fore_color.rgb = CARD_BG
    c10.line.color.rgb = BORDER_COLOR
    tf10 = c10.text_frame
    tf10.word_wrap = True

    t10 = tf10.paragraphs[0]
    t10.text = "Automated Pipeline Stages"
    t10.font.size = Pt(15)
    t10.font.bold = True
    t10.font.color.rgb = ORANGE

    b10 = [
        "10-Stage Jenkinsfile: Declarative CI/CD pipeline covering code checkout, linting, tests, build, and deploy.",
        "SonarQube Quality Gate: Automated static analysis for code smells, duplicated lines, and bugs.",
        "Trivy Vulnerability Scan: DevSecOps CVE container image scanner failing builds on critical vulnerabilities.",
        "GitHub Actions Workflow: .github/workflows/ci-cd.yml automated test runs on every pull request and push to main."
    ]
    for b in b10:
        p = tf10.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_BODY

    img_path15 = os.path.join(ss_dir, "15_cicd_pipeline_flowchart.png")
    if os.path.exists(img_path15):
        s10.shapes.add_picture(img_path15, Inches(5.9), Inches(1.5), width=Inches(6.6))

    add_footer(s10, 10)
    add_speaker_notes(s10, "For Unit 2, we implemented an automated DevSecOps pipeline. In our Admin Console, we built an interactive 7-stage pipeline visualizer that demonstrates every step: from code checkout and Jest tests to SonarQube quality gates and Trivy container vulnerability scanning before pushing to the container registry.")

    # ==========================================
    # SLIDE 11: UNIT 4 - SRE PROMETHEUS TELEMETRY
    # ==========================================
    s11 = prs.slides.add_slide(blank_layout)
    add_background(s11)
    add_header(s11, "UNIT 4: SRE OBSERVABILITY", "Prometheus Metrics Telemetry & Real-Time SRE Dashboard")

    c11 = s11.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(4.8), Inches(5.2))
    c11.fill.solid()
    c11.fill.fore_color.rgb = CARD_BG
    c11.line.color.rgb = BORDER_COLOR
    tf11 = c11.text_frame
    tf11.word_wrap = True

    t11 = tf11.paragraphs[0]
    t11.text = "Unit 4 Telemetry Metrics"
    t11.font.size = Pt(15)
    t11.font.bold = True
    t11.font.color.rgb = ORANGE

    b11 = [
        "prom-client Exposition: Standardized metrics exposition on /metrics scraping endpoint.",
        "Live Telemetry Gauges: Active HTTP request counts, average latency (ms), 0.00% error rate, and CPU/memory load.",
        "Integrated SRE Dashboard: Native Grafana-style visualizer directly inside Admin Console Tab 1.",
        "OpenMetrics Compatibility: Scraped by Prometheus server every 15 seconds with alert thresholds."
    ]
    for b in b11:
        p = tf11.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_BODY

    img_path11 = os.path.join(ss_dir, "11_unit4_sre_telemetry.png")
    if os.path.exists(img_path11):
        s11.shapes.add_picture(img_path11, Inches(5.9), Inches(1.5), width=Inches(6.6))

    add_footer(s11, 11)
    add_speaker_notes(s11, "This was a critical requirement for Unit 4: Monitoring, Logging and Security. We integrated prom-client into our Express API gateway to expose real-time metrics on /metrics. Inside our Admin Console, we built a dedicated SRE dashboard displaying live telemetry gauges for request throughput, latency percentiles, error rates, and container memory.")

    # ==========================================
    # SLIDE 12: UNIT 4 - LOGGING & DEVSECOPS AUDIT
    # ==========================================
    s12 = prs.slides.add_slide(blank_layout)
    add_background(s12)
    add_header(s12, "UNIT 4: LOGS & SECURITY", "Centralized Structured Logging & DevSecOps Security Audit")

    c12 = s12.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(4.8), Inches(5.2))
    c12.fill.solid()
    c12.fill.fore_color.rgb = CARD_BG
    c12.line.color.rgb = BORDER_COLOR
    tf12 = c12.text_frame
    tf12.word_wrap = True

    t12 = tf12.paragraphs[0]
    t12.text = "Logging & Security Audit"
    t12.font.size = Pt(15)
    t12.font.bold = True
    t12.font.color.rgb = ORANGE

    b12 = [
        "Winston Structured JSON Logging: Correlation IDs, ISO timestamps, HTTP method, path, and status codes.",
        "ELK / Fluent Bit Log Pipeline: Centralized log aggregation parsing JSON streams for fast incident forensics.",
        "Security Center Audit: Automated check for bcrypt password hashing (10 salt rounds) and stateless JWT verification.",
        "AI Log Analyzer: Python script (scripts/ai-log-analyzer.py) detecting anomaly spikes and abnormal latency."
    ]
    for b in b12:
        p = tf12.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_BODY

    img_path12 = os.path.join(ss_dir, "12_centralized_logs.png")
    if os.path.exists(img_path12):
        s12.shapes.add_picture(img_path12, Inches(5.9), Inches(1.5), width=Inches(6.6))

    add_footer(s12, 12)
    add_speaker_notes(s12, "Continuing with Unit 4, structured logging is essential for production forensics. Our Winston logger formats all requests into structured JSON with correlation IDs. Furthermore, Tab 3 of our Admin Console performs security audits confirming bcrypt hashing, JWT validity, and Trivy container vulnerability status.")

    # ==========================================
    # SLIDE 13: UNIT 3 & 5 - KUBERNETES & GITOPS
    # ==========================================
    s13 = prs.slides.add_slide(blank_layout)
    add_background(s13)
    add_header(s13, "UNIT 3 & 5: K8S & GITOPS", "Kubernetes Orchestration, HPA Autoscaling & ArgoCD")

    c13 = s13.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(5.6), Inches(5.2))
    c13.fill.solid()
    c13.fill.fore_color.rgb = CARD_BG
    c13.line.color.rgb = BORDER_COLOR
    tf13 = c13.text_frame
    tf13.word_wrap = True

    t13 = tf13.paragraphs[0]
    t13.text = "Kubernetes Infrastructure"
    t13.font.size = Pt(16)
    t13.font.bold = True
    t13.font.color.rgb = ORANGE

    b13 = [
        "Base & Prod Overlays: Kustomize structure for clean environment configuration separation.",
        "Horizontal Pod Autoscaling (HPA): Configured to dynamically scale API gateway pods from 2 to 6 replicas when CPU exceeds 70%.",
        "Zero-Downtime Rolling Updates: readinessProbe and livenessProbe ensure traffic routes only to healthy pods.",
        "RBAC & Security Context: Principle of least privilege with read-only root filesystems and non-root users."
    ]
    for b in b13:
        p = tf13.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12.5)
        p.font.color.rgb = TEXT_BODY

    c13_r = s13.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(6.8), Inches(1.5), Inches(5.7), Inches(5.2))
    c13_r.fill.solid()
    c13_r.fill.fore_color.rgb = CARD_BG
    c13_r.line.color.rgb = BORDER_COLOR
    tf13_r = c13_r.text_frame
    tf13_r.word_wrap = True

    t13_r = tf13_r.paragraphs[0]
    t13_r.text = "GitOps & Argo Rollouts"
    t13_r.font.size = Pt(16)
    t13_r.font.bold = True
    t13_r.font.color.rgb = EMERALD

    b13_r = [
        "Declarative GitOps with ArgoCD: Git repository acts as the single source of truth for all Kubernetes state.",
        "10% Canary Progressive Traffic: Argo Rollouts shifts 10% of user traffic to new image, analyzes error rate, then promotes to 100%.",
        "Automated Rollback: If canary health checks fail, rollback triggers automatically in under 5 seconds.",
        "IaC Automation: Terraform modules provisioning AWS VPC/EC2 infrastructure; 4 Ansible playbooks for host configuration."
    ]
    for b in b13_r:
        p = tf13_r.add_paragraph()
        p.text = "✔ " + b
        p.font.size = Pt(12.5)
        p.font.color.rgb = TEXT_BODY

    add_footer(s13, 13)
    add_speaker_notes(s13, "In Unit 3 and Unit 5, we progress to container orchestration and GitOps. In our Kubernetes manifests, we defined Horizontal Pod Autoscaling to automatically scale backend pods from 2 to 6 replicas under peak load. Furthermore, we configured Argo Rollouts with a 10% canary traffic-shifting strategy and automated rollback to prevent customer-facing outages.")

    # ==========================================
    # SLIDE 14: AUTOMATED TESTING & DISASTER RECOVERY
    # ==========================================
    s14 = prs.slides.add_slide(blank_layout)
    add_background(s14)
    add_header(s14, "PHASE 12: QUALITY & DR", "Automated E2E Testing & Disaster Recovery Runbooks")

    c14 = s14.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(4.8), Inches(5.2))
    c14.fill.solid()
    c14.fill.fore_color.rgb = CARD_BG
    c14.line.color.rgb = BORDER_COLOR
    tf14 = c14.text_frame
    tf14.word_wrap = True

    t14 = tf14.paragraphs[0]
    t14.text = "Testing & Resilience"
    t14.font.size = Pt(15)
    t14.font.bold = True
    t14.font.color.rgb = ORANGE

    b14 = [
        "7 Passing Jest Test Suites: 28/28 tests passing with 100% green status across all domains.",
        "Authentication & JWT Tests: Password validation, token expiration, and role-based route protection.",
        "Coupon Calculation Tests: Boundary tests for order thresholds, max discount caps, and expired coupons.",
        "Disaster Recovery (DR) Automation: PowerShell and Bash backup/restore scripts taking automated mongodump snapshots."
    ]
    for b in b14:
        p = tf14.add_paragraph()
        p.text = "• " + b
        p.font.size = Pt(12)
        p.font.color.rgb = TEXT_BODY

    img_path19 = os.path.join(ss_dir, "19_jest_tests_passing.png")
    if os.path.exists(img_path19):
        s14.shapes.add_picture(img_path19, Inches(5.9), Inches(1.5), width=Inches(6.6))

    add_footer(s14, 14)
    add_speaker_notes(s14, "Reliability engineering requires rigorous automated testing and disaster recovery. All 7 Jest test suites pass cleanly, validating authentication, coupon math, and order lifecycles. We also engineered automated disaster recovery scripts that execute mongodump backups and automated restoration drills.")

    # ==========================================
    # SLIDE 15: CONCLUSION & VIVA Q&A
    # ==========================================
    s15 = prs.slides.add_slide(blank_layout)
    add_background(s15, RGBColor(10, 15, 29))

    ribbon15 = s15.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.12))
    ribbon15.fill.solid()
    ribbon15.fill.fore_color.rgb = ORANGE
    ribbon15.line.fill.background()

    add_header(s15, "PROJECT SUMMARY", "Conclusion, Academic Rubric Mapping & Viva Q&A")

    c15 = s15.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, Inches(0.8), Inches(1.5), Inches(11.7), Inches(5.2))
    c15.fill.solid()
    c15.fill.fore_color.rgb = CARD_BG
    c15.line.color.rgb = BORDER_COLOR
    tf15 = c15.text_frame
    tf15.word_wrap = True

    t15 = tf15.paragraphs[0]
    t15.text = "Full Curriculum & Rubric Fulfillment"
    t15.font.size = Pt(16)
    t15.font.bold = True
    t15.font.color.rgb = EMERALD

    summary_items = [
        "✔ Unit 1 (DevOps Principles): Microservices architecture, Git branching model (main/develop), complete documentation.",
        "✔ Unit 2 (CI/CD Pipelines): 10-stage Jenkinsfile, SonarQube quality gate, Trivy CVE scanning, GitHub Actions automation.",
        "✔ Unit 3 (Containerization & K8s): Multi-stage Dockerfiles, Docker Compose stack, K8s manifests, HPA autoscaling (2-6 pods).",
        "✔ Unit 4 (Monitoring, Logging & Security): prom-client /metrics, Winston JSON logging, Unit 4 SRE Dashboard in Admin Console.",
        "✔ Unit 5 (IaC & Configuration): Terraform modular cloud infrastructure, 4 Ansible playbooks, ArgoCD GitOps canary rollouts.",
        "✔ 100% Phase Completion: All 12 project phases verified, tested, pushed to GitHub, and running live in Docker Desktop."
    ]
    for item in summary_items:
        p = tf15.add_paragraph()
        p.text = item
        p.font.size = Pt(13)
        p.font.color.rgb = TEXT_BODY

    p_qa = tf15.add_paragraph()
    p_qa.text = "\nThank you! The live system is running and open for demonstration & Viva questions."
    p_qa.font.size = Pt(14)
    p_qa.font.bold = True
    p_qa.font.color.rgb = ORANGE
    p_qa.alignment = PP_ALIGN.CENTER

    add_footer(s15, 15)
    add_speaker_notes(s15, "In conclusion, QuickBite bridges academic theory with production DevOps engineering. Every single unit of our syllabus—from Docker containerization and Jenkins CI/CD to Prometheus SRE telemetry and Kubernetes HPA—is fully implemented and validated with passing automated tests. Thank you, professors. I am now ready for live demonstration and your questions.")

    output_path = os.path.abspath(r"c:\Users\Acer\Downloads\biscuit\QuickBite_Capstone_Presentation.pptx")
    prs.save(output_path)
    print(f"Presentation saved successfully to: {output_path}")

if __name__ == "__main__":
    create_quickbite_presentation()
