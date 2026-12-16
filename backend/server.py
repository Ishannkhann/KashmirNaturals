import asyncio
import os
import uuid
import re
from contextlib import suppress
from datetime import datetime, timezone, timedelta
from pathlib import Path
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, HTTPException, Depends, Query
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")
security = HTTPBearer(auto_error=False)

def now_iso():
    return datetime.now(timezone.utc).isoformat()

# ---------- Models ----------
class OrderItem(BaseModel):
    product_id: str
    name: str
    price: float
    qty: int
    weight: str = ""

class Customer(BaseModel):
    name: str
    phone: str
    address: str
    notes: str = ""

class OrderCreate(BaseModel):
    customer: Customer
    items: List[OrderItem]

class OrderStatus(BaseModel):
    status: str

class ProductUpdate(BaseModel):
    price: Optional[float] = None
    in_stock: Optional[bool] = None

class SettingsUpdate(BaseModel):
    upi_id: Optional[str] = None
    payee_name: Optional[str] = None

class AdminLogin(BaseModel):
    password: str

# ---------- Seed catalog (names/prices from Kashmir Box food section) ----------
IMG = {
    "saffron": "https://images.pexels.com/photos/10487658/pexels-photo-10487658.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "kahwa_tea": "https://images.unsplash.com/photo-1709004157726-cb9df09bfce5?w=940&q=85&auto=format&fit=crop",
    "almonds": "https://images.unsplash.com/photo-1769255484682-c7260b13d564?w=940&q=85&auto=format&fit=crop",
    "kagzi": "https://images.pexels.com/photos/6003907/pexels-photo-6003907.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "walnut": "https://images.unsplash.com/photo-1524593656068-fbac72624bb0?w=940&q=85&auto=format&fit=crop",
    "walnut_scoop": "https://images.pexels.com/photos/41470423/pexels-photo-41470423.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "honey_gold": "https://images.unsplash.com/photo-1771405317876-616a62efd97e?w=940&q=85&auto=format&fit=crop",
    "honey_jars": "https://images.pexels.com/photos/5865194/pexels-photo-5865194.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "honey_bee": "https://images.unsplash.com/photo-1761485172756-389ac9bf5b4f?w=940&q=85&auto=format&fit=crop",
    "honey_mug": "https://images.unsplash.com/photo-1771405317858-fa2d404b6d71?w=940&q=85&auto=format&fit=crop",
    "dried_plate": "https://images.pexels.com/photos/5425018/pexels-photo-5425018.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "apricots": "https://images.unsplash.com/photo-1720121955353-244d71f95d60?w=940&q=85&auto=format&fit=crop",
    "cranberry": "https://images.pexels.com/photos/38802747/pexels-photo-38802747.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "fusion": "https://images.pexels.com/photos/32282191/pexels-photo-32282191.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "walnut_rustic": "https://images.pexels.com/photos/34148605/pexels-photo-34148605.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "tea_set": "https://images.pexels.com/photos/16228396/pexels-photo-16228396.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "tea_red": "https://images.unsplash.com/photo-1613548058180-7737ef209505?w=940&q=85&auto=format&fit=crop",
    "chai_clay": "https://images.pexels.com/photos/20270270/pexels-photo-20270270.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "tea_jar": "https://images.unsplash.com/photo-1613343454178-62b877b1150d?w=940&q=85&auto=format&fit=crop",
    "morels": "https://images.pexels.com/photos/22882529/pexels-photo-22882529.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "chillies_bowl": "https://images.unsplash.com/photo-1763994685403-88aaa750af61?w=940&q=85&auto=format&fit=crop",
    "chilli_powder": "https://images.pexels.com/photos/33440713/pexels-photo-33440713.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "salt": "https://images.pexels.com/photos/9974508/pexels-photo-9974508.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "masala_market": "https://images.unsplash.com/photo-1784382265443-b90fc6b9c349?w=940&q=85&auto=format&fit=crop",
    "masala_powder": "https://images.unsplash.com/photo-1543376798-62217a8d85cc?w=940&q=85&auto=format&fit=crop",
    "mawal": "https://images.pexels.com/photos/5107129/pexels-photo-5107129.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "rajma": "https://images.pexels.com/photos/13620783/pexels-photo-13620783.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "beans_white": "https://images.unsplash.com/photo-1624589879786-c5bd7db6f88d?w=940&q=85&auto=format&fit=crop",
    "grains_top": "https://images.pexels.com/photos/8108057/pexels-photo-8108057.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "yellow_beans": "https://images.unsplash.com/photo-1610401882421-f05386f4dfc5?w=940&q=85&auto=format&fit=crop",
    "pickle": "https://images.pexels.com/photos/11584813/pexels-photo-11584813.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "pickle_jars": "https://images.pexels.com/photos/38857376/pexels-photo-38857376.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "shilajit_spoons": "https://images.pexels.com/photos/357743/pexels-photo-357743.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    "honey_bw": "https://images.pexels.com/photos/30969035/pexels-photo-30969035.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
}

SEED_PRODUCTS = [
    # Saffron
    ("Kashmiri Mongra Saffron Strands", 499, "1 g", "Saffron", "Pampore's Original and 100% Pure Kashmiri Mongra saffron, hand-picked deep-red stigmas.", "saffron", True),
    ("Kashmiri Saffron Kahwa", 399, "250 g", "Saffron", "Traditional Kashmiri green tea blended with Mongra saffron, almonds and warm spices.", "kahwa_tea", True),
    # Dry Fruits
    ("Premium Single Tree Kashmiri Almonds", 789, "500 g", "Dry Fruits", "Mamra Badaam Giri, protein rich, high in natural oils.", "almonds", True),
    ("Premium Walnut Kernels (Snow White Half)", 629, "500 g", "Dry Fruits", "Dried walnut kernels, high in natural oils, omega-3 vegan.", "walnut", True),
    ("Premium Walnut Kernels (Snow White Quarter)", 519, "500 g", "Dry Fruits", "Dried walnut kernels, high in natural oils, omega-3 vegan.", "walnut_scoop", True),
    ("Kashmiri Dried Figs", 999, "500 g", "Dry Fruits", "Dietary fibre enriched, natural honey sweetness.", "dried_plate", True),
    ("Hunza Dried Apricots", 539, "500 g", "Dry Fruits", "Dehydrated fresh apricots, sun dried.", "apricots", True),
    ("Premium Dried Cranberry", 629, "500 g", "Dry Fruits", "Rich in vitamin C and fibre.", "cranberry", True),
    ("Kagzi Badaam", 489, "500 g", "Dry Fruits", "Soft-shell Kashmiri almonds, protein rich.", "kagzi", True),
    ("Koshur Dry Fruit Mix", 799, "500 g", "Dry Fruits", "A hearty mix of premium Kashmiri dry fruits.", "dried_plate", True),
    ("Kashmiri Saffron Dry Fruit Fusion", 399, "150 g", "Dry Fruits", "Nutritious superfood mix of dried fruits, nuts and saffron.", "fusion", True),
    ("Premium Kashmiri Almonds & Walnut Kernels Combo", 1399, "1 kg", "Dry Fruits", "A perfect pairing of single-tree almonds and snow-white walnut kernels.", "walnut_rustic", True),
    # Honey
    ("Original Acacia Honey", 399, "350 g", "Honey", "100% pure organic superfood, unpasteurized mono-floral honey, no sugar added.", "honey_gold", True),
    ("Pure Saffron Honey", 349, "350 g", "Honey", "Unpasteurized natural sweetener infused with Kashmiri saffron.", "honey_jars", True),
    ("Multi Floral Dry Fruit Honey", 429, "350 g", "Honey", "Natural sweetener with a blend of nuts and dry fruits, no sugar added.", "honey_bee", True),
    ("Gulkand Honey Marmalade", 349, "350 g", "Honey", "Rose petal honey fusion, natural coolant, no sugar added.", "honey_mug", True),
    # Teas & Kehwas
    ("Dried Apple & Plum Tea", 379, "50 g", "Teas & Kehwas", "Herbal fruit tea made with dried Kashmiri apples and plums, blended with black tea leaves.", "tea_set", True),
    ("Hibiscus Rose Tea", 379, "50 g", "Teas & Kehwas", "Refreshing herbal flower tea with hibiscus and rose, known for skin detox.", "tea_red", True),
    ("Jasmine Green Tea", 299, "50 g", "Teas & Kehwas", "Calming green tea infused with 100% natural jasmine buds.", "tea_jar", True),
    ("Classic Chamomile Tea", 249, "35 g", "Teas & Kehwas", "Caffeine-free chamomile flower tea that promotes sleep and relaxation.", "chai_clay", True),
    ("Kashmiri Kehwa Mix & Mongra Saffron Combo", 799, "Combo", "Teas & Kehwas", "A delightful combo of Kashmiri kehwa mix and Mongra saffron.", "kahwa_tea", True),
    # Spices & Herbs
    ("Gucchi Mushrooms", 1099, "25 g", "Spices & Herbs", "Dried Himalayan morels, naturally sun dried, the valley's most prized mushroom.", "morels", True),
    ("Kashmiri Dried Red Chillies", 479, "250 g", "Spices & Herbs", "Whole sun-dried chillies, no added flavours or colours.", "chillies_bowl", True),
    ("Kashmiri Red Chilli Powder", 499, "250 g", "Spices & Herbs", "Vibrant masala powder, no added flavours or colours.", "chilli_powder", True),
    ("Himalayan Rock Salt", 179, "500 g", "Spices & Herbs", "Premium pink salt, mineral rich, all purpose cooking salt.", "salt", True),
    ("Kashmiri Masala Mix", 349, "200 g", "Spices & Herbs", "Seasoning garam masala, no artificial colour or flavour.", "masala_powder", True),
    ("Kashmiri Mawal Powder", 299, "90 g", "Spices & Herbs", "Natural food colour and flavour from dried cockscomb flowers.", "mawal", True),
    # Pulses & Grains
    ("Kashmiri Red Rajma", 249, "500 g", "Pulses & Grains", "Red kidney beans, unpolished pulses, vegan protein.", "rajma", True),
    ("Mushk Budij Rice", 399, "500 g", "Pulses & Grains", "Kashmiri premium short-grain aromatic white rice.", "grains_top", True),
    ("Kashmiri Warimuth", 299, "500 g", "Pulses & Grains", "Black beans, unpolished, rich in protein and fibre.", "beans_white", True),
    ("Kashmiri Yellow Rajma", 349, "500 g", "Pulses & Grains", "Yellow kidney beans, unpolished pulses, vegan protein.", "yellow_beans", True),
    # Pickles
    ("Mustard Oil Mix Veg Pickle", 299, "250 g", "Pickles", "Farm fresh vegetables in mustard oil, good for digestion.", "pickle", True),
    ("Mustard Oil Garlic Pickle", 479, "400 g", "Pickles", "Farm fresh garlic in mustard oil, gourmet healthy pickle.", "pickle_jars", True),
    # Shilajit
    ("Himalayan Shilajit & Mongra Saffron Combo", 1199, "Combo", "Shilajit", "Premium Himalayan shilajit paired with Pampore Mongra saffron.", "shilajit_spoons", True),
    ("Kashmiri White Honey & Shilajit Combo", 1099, "Combo", "Shilajit", "Pure white honey combined with Himalayan shilajit for enhanced benefits.", "honey_bw", True),
]

DEFAULT_SETTINGS = {
    "key": "store",
    "upi_id": "",
    "payee_name": "Kashmir Naturals",
    "contact_phones": ["+91 9086000046", "+91 9541970797", "+91 9891514797", "+91 6005650016"],
    "address": "Lane no 6, Sonarkul, Karanagar - Srinagar 190010",
}

VALID_STATUSES = {"pending", "claimed", "confirmed", "shipped", "delivered", "cancelled"}


async def seed_if_empty():
    if await db.products.count_documents({}) == 0:
        docs = []
        for name, price, weight, category, desc, img, stock in SEED_PRODUCTS:
            docs.append({
                "id": str(uuid.uuid4()),
                "name": name,
                "price": price,
                "weight": weight,
                "category": category,
                "description": desc,
                "image": IMG[img],
                "in_stock": stock,
                "featured": category in ("Saffron", "Honey", "Dry Fruits") and price >= 499,
                "created_at": now_iso(),
            })
        await db.products.insert_many(docs)
    if await db.settings.count_documents({"key": "store"}) == 0:
        await db.settings.insert_one(dict(DEFAULT_SETTINGS))


def clean_doc(doc):
    doc.pop("_id", None)
    return doc


async def require_admin(creds: HTTPAuthorizationCredentials = Depends(security)):
    if not creds or not await db.admin_tokens.find_one({"token": creds.credentials}):
        raise HTTPException(status_code=401, detail="Unauthorized")
    return True


# ---------- Public routes ----------
@api_router.get("/")
async def root():
    return {"message": "Kashmir Naturals API"}

@api_router.get("/products")
async def list_products(category: Optional[str] = None, featured: Optional[bool] = None):
    q = {}
    if category and category != "All":
        q["category"] = category
    if featured is not None:
        q["featured"] = featured
    docs = await db.products.find(q, {"_id": 0}).sort("price", 1).to_list(200)
    return docs

@api_router.get("/products/{pid}")
async def get_product(pid: str):
    doc = await db.products.find_one({"id": pid}, {"_id": 0})
    if not doc:
        raise HTTPException(404, "Product not found")
    return doc

@api_router.get("/categories")
async def get_categories():
    cats = await db.products.distinct("category")
    counts = {}
    for c in cats:
        counts[c] = await db.products.count_documents({"category": c})
    return [{"name": c, "count": counts[c]} for c in sorted(cats)]

@api_router.get("/settings")
async def get_settings():
    doc = await db.settings.find_one({"key": "store"}, {"_id": 0})
    return doc or {}

@api_router.post("/orders")
async def create_order(payload: OrderCreate):
    if not payload.items:
        raise HTTPException(400, "Cart is empty")
    if not re.fullmatch(r"[0-9+\-\s]{8,15}", payload.customer.phone):
        raise HTTPException(400, "Invalid phone number")
    items, amount = [], 0.0
    for it in payload.items:
        prod = await db.products.find_one({"id": it.product_id}, {"_id": 0})
        if not prod or not prod.get("in_stock"):
            raise HTTPException(400, f"Unavailable: {it.name}")
        qty = max(1, min(20, it.qty))
        items.append({"product_id": prod["id"], "name": prod["name"], "price": prod["price"], "qty": qty, "weight": prod.get("weight", "")})
        amount += prod["price"] * qty
    order = {
        "id": str(uuid.uuid4()),
        "order_number": "KN-" + uuid.uuid4().hex[:6].upper(),
        "customer": payload.customer.model_dump(),
        "items": items,
        "amount": round(amount, 2),
        "status": "pending",
        "payment_claimed": False,
        "created_at": now_iso(),
    }
    await db.orders.insert_one(order)
    return clean_doc(order)

@api_router.get("/orders/{oid}")
async def get_order(oid: str):
    doc = await db.orders.find_one({"id": oid}, {"_id": 0})
    if not doc:
        raise HTTPException(404, "Order not found")
    return doc

@api_router.post("/orders/{oid}/claimed")
async def claim_payment(oid: str):
    res = await db.orders.update_one({"id": oid}, {"$set": {"payment_claimed": True}})
    if res.matched_count == 0:
        raise HTTPException(404, "Order not found")
    return {"ok": True}

# ---------- Admin ----------
@api_router.post("/admin/login")
async def admin_login(payload: AdminLogin):
    if payload.password != os.environ.get("ADMIN_PASSWORD", ""):
        raise HTTPException(401, "Wrong password")
    token = uuid.uuid4().hex
    await db.admin_tokens.insert_one({"token": token, "created_at": now_iso(),
                                      "expires_at": (datetime.now(timezone.utc) + timedelta(days=14)).isoformat()})
    return {"token": token}

@api_router.get("/admin/orders")
async def admin_orders(_: bool = Depends(require_admin)):
    docs = await db.orders.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return docs

@api_router.patch("/admin/orders/{oid}")
async def admin_update_order(oid: str, payload: OrderStatus, _: bool = Depends(require_admin)):
    if payload.status not in VALID_STATUSES:
        raise HTTPException(400, "Invalid status")
    res = await db.orders.update_one({"id": oid}, {"$set": {"status": payload.status}})
    if res.matched_count == 0:
        raise HTTPException(404, "Order not found")
    return {"ok": True}

@api_router.patch("/admin/products/{pid}")
async def admin_update_product(pid: str, payload: ProductUpdate, _: bool = Depends(require_admin)):
    update = {k: v for k, v in payload.model_dump().items() if v is not None}
    if not update:
        raise HTTPException(400, "Nothing to update")
    res = await db.products.update_one({"id": pid}, {"$set": update})
    if res.matched_count == 0:
        raise HTTPException(404, "Product not found")
    return {"ok": True}

@api_router.put("/admin/settings")
async def admin_update_settings(payload: SettingsUpdate, _: bool = Depends(require_admin)):
    update = {k: v for k, v in payload.model_dump().items() if v is not None}
    await db.settings.update_one({"key": "store"}, {"$set": update}, upsert=True)
    return {"ok": True}

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
async def startup():
    await seed_if_empty()

@app.on_event("shutdown")
async def shutdown():
    client.close()
