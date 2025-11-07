React - frontend (next steps)

Go through Documentation: https://react.dev/learnhttps://legacy.reactjs.org/docs/getting-started.htmlhttps://legacy.reactjs.org/docs/faq-ajax.html (overview)
https://nodejs.org/docs/latest/api/
https://www.mongodb.com/docs/

https://docs.nestjs.com/first-steps
https://expressjs.com/

Contact book - login - table - list of first name/second name/ph no/email/ gmail icon to send email (with CRUD on it) - form has to be AGAX - tag customer to organisation - edit (pop up - delete - remove)

List of org
List of customers
Use:
React & NestJS or ExpressJS for Frontend
NodeJS for Backend
MongoDB for Database (NoSQL)(api’s on nestjs connect to mongo-db)

Understand components (they come with caviats)

Components & libraries used with a small 5 slider ppt

Dont use frameworks for React, use a Library (MUI & Tailwind)

ppt (problem statement, solution, technology walkthrough) + demo + Code walkthrough

VS-Code, npm, mongo cloud, 

………………………………………………………………………………

A clear, beginner-friendly path using React (with Vite) + Tailwind + MUI on the frontend and NestJS + MongoDB (Atlas) + Mongoose on the backend. 

1) Prereqs (one-time installs)
* VS Code (with extensions: ESLint, Prettier, Tailwind CSS IntelliSense).
* Node.js LTS (comes with npm).
* MongoDB Atlas account (free cluster).
* NestJS CLI: npm i -g @nestjs/cli
* Git (optional but recommended).

2) Create the Backend (NestJS + MongoDB)
2.1 Scaffold
# in a new folder, e.g., contact-book
nest new server
# choose npm or yarn
cd server
npm i @nestjs/mongoose mongoose bcrypt jsonwebtoken @nestjs/jwt
npm i -D @types/bcrypt @types/jsonwebtoken
2.2 Connect to MongoDB Atlas
1. Create a free cluster in MongoDB Atlas → create a DB user → get your connection string.
2. In server/.env:
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority
JWT_SECRET=supersecret_change_me
1. Load env (quick way):
npm i dotenv
Edit src/main.ts top:
import 'dotenv/config';
2.3 Root module wiring (app.module.ts)
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { OrgsModule } from './orgs/orgs.module';
import { ContactsModule } from './contacts/contacts.module';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGODB_URI as string),
    AuthModule,
    OrgsModule,
    ContactsModule,
  ],
})
export class AppModule {}
2.4 Schemas (Mongoose)
src/orgs/schemas/org.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
export type OrgDocument = HydratedDocument<Org>;

@Schema({ timestamps: true })
export class Org {
  @Prop({ required: true, trim: true, unique: true })
  name: string;
}
export const OrgSchema = SchemaFactory.createForClass(Org);
src/contacts/schemas/contact.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';
export type ContactDocument = HydratedDocument<Contact>;

@Schema({ timestamps: true })
export class Contact {
  @Prop({ required: true, trim: true })
  firstName: string;

  @Prop({ required: true, trim: true })
  lastName: string;

  @Prop({ trim: true })
  phone?: string;

  @Prop({ required: true, trim: true, lowercase: true })
  email: string;

  @Prop({ type: Types.ObjectId, ref: 'Org', required: true })
  orgId: Types.ObjectId;
}
export const ContactSchema = SchemaFactory.createForClass(Contact);
2.5 Auth (very simple JWT)
src/auth/user.schema.ts
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
@Schema()
export class User {
  @Prop({ unique: true, required: true, lowercase: true }) email: string;
  @Prop({ required: true }) passwordHash: string;
}
export const UserSchema = SchemaFactory.createForClass(User);
src/auth/auth.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { User, UserSchema } from './user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    JwtModule.register({ secret: process.env.JWT_SECRET }),
  ],
  controllers: [AuthController],
  providers: [AuthService],
})
export class AuthModule {}
src/auth/auth.service.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { User } from './user.schema';

@Injectable()
export class AuthService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwt: JwtService,
  ) {}

  async register(email: string, password: string) {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await this.userModel.create({ email, passwordHash });
    return { ok: true, id: user._id };
  }

  async login(email: string, password: string) {
    const user = await this.userModel.findOne({ email }).lean();
    if (!user) throw new UnauthorizedException();
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) throw new UnauthorizedException();
    const token = await this.jwt.signAsync({ sub: user._id, email: user.email });
    return { token };
  }
}
src/auth/auth.controller.ts
import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register')
  register(@Body() dto: { email: string; password: string }) {
    return this.auth.register(dto.email, dto.password);
  }

  @Post('login')
  login(@Body() dto: { email: string; password: string }) {
    return this.auth.login(dto.email, dto.password);
  }
}
2.6 Simple JWT guard (protect CRUD)
src/auth/jwt.guard.ts
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class JwtGuard implements CanActivate {
  constructor(private jwt: JwtService) {}
  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest();
    const auth = req.headers.authorization || '';
    const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
    if (!token) throw new UnauthorizedException();
    req.user = await this.jwt.verifyAsync(token);
    return true;
  }
}
2.7 Orgs & Contacts modules/controllers
src/orgs/orgs.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Org, OrgSchema } from './schemas/org.schema';
import { OrgsController } from './orgs.controller';
import { OrgsService } from './orgs.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Org.name, schema: OrgSchema }])],
  controllers: [OrgsController],
  providers: [OrgsService],
})
export class OrgsModule {}
src/orgs/orgs.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Org } from './schemas/org.schema';

@Injectable()
export class OrgsService {
  constructor(@InjectModel(Org.name) private model: Model<Org>) {}
  list() { return this.model.find().sort({ name: 1 }); }
  create(name: string) { return this.model.create({ name }); }
  remove(id: string) { return this.model.findByIdAndDelete(id); }
}
src/orgs/orgs.controller.ts
import { Body, Controller, Delete, Get, Post, UseGuards, Param } from '@nestjs/common';
import { OrgsService } from './orgs.service';
import { JwtGuard } from '../auth/jwt.guard';

@UseGuards(JwtGuard)
@Controller('orgs')
export class OrgsController {
  constructor(private svc: OrgsService) {}
  @Get() list() { return this.svc.list(); }
  @Post() create(@Body() dto: { name: string }) { return this.svc.create(dto.name); }
  @Delete(':id') remove(@Param('id') id: string) { return this.svc.remove(id); }
}
src/contacts/contacts.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Contact, ContactSchema } from './schemas/contact.schema';
import { ContactsController } from './contacts.controller';
import { ContactsService } from './contacts.service';

@Module({
  imports: [MongooseModule.forFeature([{ name: Contact.name, schema: ContactSchema }])],
  controllers: [ContactsController],
  providers: [ContactsService],
})
export class ContactsModule {}
src/contacts/contacts.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Contact } from './schemas/contact.schema';

@Injectable()
export class ContactsService {
  constructor(@InjectModel(Contact.name) private model: Model<Contact>) {}

  list(orgId?: string) {
    const q = orgId ? { orgId: new Types.ObjectId(orgId) } : {};
    return this.model.find(q).sort({ lastName: 1, firstName: 1 });
  }
  create(dto: any) { return this.model.create(dto); }
  update(id: string, dto: any) { return this.model.findByIdAndUpdate(id, dto, { new: true }); }
  remove(id: string) { return this.model.findByIdAndDelete(id); }
}
src/contacts/contacts.controller.ts
import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { JwtGuard } from '../auth/jwt.guard';

@UseGuards(JwtGuard)
@Controller('contacts')
export class ContactsController {
  constructor(private svc: ContactsService) {}

  @Get()
  list(@Query('orgId') orgId?: string) {
    return this.svc.list(orgId);
  }

  @Post()
  create(@Body() dto: any) {
    return this.svc.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() dto: any) {
    return this.svc.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.svc.remove(id);
  }
}
2.8 Run the server
npm run start:dev
# API on http://localhost:3000

3) Create the Frontend (React + Vite + Tailwind + MUI)
3.1 Scaffold + install deps
cd ..
npm create vite@latest client -- --template react-ts
cd client
npm i @mui/material @mui/icons-material @mui/x-data-grid axios react-hook-form zod
npm i -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
tailwind.config.cjs
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{ts,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
src/index.css (top add Tailwind directives)
@tailwind base;
@tailwind components;
@tailwind utilities;
3.2 Simple API helper (AJAX via axios)
src/api.ts
import axios from 'axios';
const api = axios.create({ baseURL: 'http://localhost:3000' });

export function setToken(token?: string) {
  if (token) api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  else delete api.defaults.headers.common['Authorization'];
}

export const Auth = {
  register: (email: string, password: string) => api.post('/auth/register', { email, password }),
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
};

export const Orgs = {
  list: () => api.get('/orgs'),
  create: (name: string) => api.post('/orgs', { name }),
  remove: (id: string) => api.delete(`/orgs/${id}`),
};

export const Contacts = {
  list: (orgId?: string) => api.get('/contacts', { params: { orgId } }),
  create: (dto: any) => api.post('/contacts', dto),
  update: (id: string, dto: any) => api.put(`/contacts/${id}`, dto),
  remove: (id: string) => api.delete(`/contacts/${id}`),
};
export default api;
3.3 Auth/Login page (minimal)
src/pages/LoginPage.tsx
import { useState } from 'react';
import { Button, TextField, Paper } from '@mui/material';
import { Auth } from '../api';
import { setToken } from '../api';

export default function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password');
  const [mode, setMode] = useState<'login'|'register'>('login');

  const submit = async () => {
    if (mode === 'register') await Auth.register(email, password);
    const { data } = await Auth.login(email, password);
    setToken(data.token);
    onLogin();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Paper className="p-8 w-full max-w-md">
        <h1 className="text-2xl font-semibold mb-4">{mode === 'login' ? 'Login' : 'Register'}</h1>
        <div className="flex flex-col gap-3">
          <TextField label="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <TextField type="password" label="Password" value={password} onChange={e=>setPassword(e.target.value)} />
          <Button variant="contained" onClick={submit}>
            {mode === 'login' ? 'Login' : 'Create Account'}
          </Button>
          <Button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
            Switch to {mode === 'login' ? 'Register' : 'Login'}
          </Button>
        </div>
      </Paper>
    </div>
  );
}
3.4 Orgs list + select
src/components/OrgList.tsx
import { useEffect, useState } from 'react';
import { Orgs } from '../api';
import { Button, List, ListItem, ListItemText, TextField } from '@mui/material';

export default function OrgList({ onSelect }: { onSelect: (orgId?: string)=>void }) {
  const [orgs, setOrgs] = useState<any[]>([]);
  const [name, setName] = useState('');

  const refresh = async () => setOrgs((await Orgs.list()).data);
  useEffect(()=>{ refresh(); },[]);

  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <TextField size="small" label="New Org" value={name} onChange={e=>setName(e.target.value)} />
        <Button variant="contained" onClick={async()=>{ if(name){ await Orgs.create(name); setName(''); refresh(); } }}>
          Add
        </Button>
      </div>
      <List>
        <ListItem button onClick={()=>onSelect(undefined)}><ListItemText primary="All Organizations" /></ListItem>
        {orgs.map(o=>(
          <ListItem key={o._id} button onClick={()=>onSelect(o._id)}>
            <ListItemText primary={o.name} />
            <Button size="small" onClick={async(e)=>{ e.stopPropagation(); await Orgs.remove(o._id); refresh(); }}>Remove</Button>
          </ListItem>
        ))}
      </List>
    </div>
  );
}
3.5 Contacts table + modal (CRUD)
src/components/ContactTable.tsx
import { useEffect, useState } from 'react';
import { Contacts } from '../api';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, IconButton } from '@mui/material';
import MailOutlineIcon from '@mui/icons-material/MailOutline';

function ContactForm({ open, onClose, initial, onSave }: any) {
  const [form, setForm] = useState(initial || { firstName:'', lastName:'', email:'', phone:'', orgId:'' });
  useEffect(()=> setForm(initial || { firstName:'', lastName:'', email:'', phone:'', orgId: form.orgId || '' }), [initial]);
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{initial? 'Edit Contact' : 'New Contact'}</DialogTitle>
      <DialogContent className="flex flex-col gap-3 mt-2">
        <TextField label="First Name" value={form.firstName} onChange={e=>setForm({...form, firstName:e.target.value})}/>
        <TextField label="Last Name" value={form.lastName} onChange={e=>setForm({...form, lastName:e.target.value})}/>
        <TextField label="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
        <TextField label="Phone" value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})}/>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={()=>onSave(form)}>Save</Button>
      </DialogActions>
    </Dialog>
  );
}

export default function ContactTable({ orgId }: { orgId?: string }) {
  const [rows, setRows] = useState<any[]>([]);
  const [modal, setModal] = useState<{open:boolean; initial?:any}>({open:false});

  const refresh = async () => {
    const { data } = await Contacts.list(orgId);
    setRows(data);
  };
  useEffect(()=>{ refresh(); },[orgId]);

  const columns: GridColDef[] = [
    { field: 'firstName', headerName: 'First Name', flex: 1 },
    { field: 'lastName', headerName: 'Last Name', flex: 1 },
    { field: 'phone', headerName: 'Phone', flex: 1 },
    { field: 'email', headerName: 'Email', flex: 1,
      renderCell: (params)=> (
        <div className="flex items-center gap-2">
          <span>{params.value}</span>
          <IconButton size="small" onClick={()=> window.location.href=`mailto:${params.value}`}>
            <MailOutlineIcon fontSize="small" />
          </IconButton>
        </div>
      )
    },
    {
      field: 'actions', headerName: 'Actions', width: 180, sortable:false, filterable:false,
      renderCell: (params)=> (
        <div className="flex gap-2">
          <Button size="small" onClick={()=> setModal({open:true, initial: params.row})}>Edit</Button>
          <Button size="small" color="error" onClick={async()=>{ await Contacts.remove(params.row._id); refresh(); }}>Delete</Button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-3">
      <div className="flex justify-between">
        <h2 className="text-xl font-semibold">Contacts {orgId? '(filtered)': ''}</h2>
        <Button variant="contained" onClick={()=> setModal({open:true})}>Add Contact</Button>
      </div>
      <div style={{ height: 480 }}>
        <DataGrid rows={rows} columns={columns} getRowId={(r)=>r._id} />
      </div>

      <ContactForm
        open={modal.open}
        initial={modal.initial}
        onClose={()=> setModal({open:false})}
        onSave={async(form)=>{
          if (modal.initial) await Contacts.update(modal.initial._id, { ...modal.initial, ...form, orgId });
          else await Contacts.create({ ...form, orgId });
          setModal({open:false});
          refresh();
        }}
      />
    </div>
  );
}
3.6 App shell to tie it together
src/App.tsx
import { useState } from 'react';
import LoginPage from './pages/LoginPage';
import OrgList from './components/OrgList';
import ContactTable from './components/ContactTable';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [orgId, setOrgId] = useState<string|undefined>(undefined);

  if (!loggedIn) return <LoginPage onLogin={()=>setLoggedIn(true)} />;

  return (
    <div className="min-h-screen grid md:grid-cols-4">
      <aside className="md:col-span-1 p-4 border-r">
        <h1 className="text-2xl font-semibold mb-2">Organizations</h1>
        <OrgList onSelect={setOrgId} />
      </aside>
      <main className="md:col-span-3 p-4">
        <ContactTable orgId={orgId} />
      </main>
    </div>
  );
}
3.7 Run the client
npm run dev
# http://localhost:5173

4) How to Demo (5–7 minutes)
1. Register & Login with demo credentials → token set in axios headers.
2. Create Orgs (“Acme”, “Globex”). Click org → filter contacts.
3. Add Contact (modal): first/last/phone/email → Save → row appears.
4. Edit/Delete using buttons on each row.
5. Gmail icon opens default mail app (mailto:).
6. Refresh: confirm persistence via MongoDB Atlas collections.

5) Suggested Folder Structure
contact-book/
  server/           # NestJS
    src/
      auth/
      orgs/
      contacts/
      main.ts
      app.module.ts
    .env
  client/           # React + Vite + Tailwind + MUI
    src/
      pages/
      components/
      api.ts
      App.tsx
    index.html
    tailwind.config.cjs

6) Common “Gotchas” (caveats)
* CORS: If the browser blocks requests, enable CORS in Nest main.ts:app.enableCors({ origin: 'http://localhost:5173', credentials: false });
* 
* JWT missing: 401 errors mean you didn’t set the token after login.
* Atlas IP allowlist: Add 0.0.0.0/0 (or your IP) in Network Access while testing.
* AJAX vs “AGAX”: You likely meant AJAX (XHR/fetch/axios). We’re using axios.

7) What you’ll learn (VS Code + npm + Atlas)
* Create/Run servers with npm scripts (start:dev, dev).
* Debug React and Nest with VS Code launch configs (optional).
* Manage secrets in .env, never commit them.
* Observe your data live in MongoDB Atlas.

…………………………………………………………………………………….

Packaged two zipped starters and expanded auth with refresh tokens (httpOnly cookie) and access-token persistence in localStorage. Included is an axios interceptor that auto-refreshes on 401 and retries the original request.
* Server (NestJS + MongoDB + JWT access/refresh)Download server-refresh-starter.zip
* Client (React + Vite + Tailwind + MUI, localStorage + auto-refresh)Download client-refresh-starter.zip
* (From earlier) Slides:Contact Book – 5-slide deck

How to run (quick start)
1) Backend
unzip server-refresh-starter.zip -d server-refresh
cd server-refresh
cp .env.example .env
# Fill out MONGODB_URI (Atlas), set CLIENT_ORIGIN if needed
npm i
npm run start:dev
# → http://localhost:3000
2) Frontend
unzip client-refresh-starter.zip -d client-refresh
cd client-refresh
npm i
npm run dev
# → http://localhost:5173
The backend enables CORS with credentials: true so the browser can send/receive the httpOnly refresh cookie. The client’s axios instance has withCredentials: true.

What changed vs previous version
* Access token (short-lived): stored in localStorage and attached as Authorization: Bearer ....
* Refresh token (long-lived): stored server-side as a signed JWT and sent to the browser as an httpOnly cookie (jid) scoped to /auth. This avoids exposing the refresh token to JavaScript.
* Auto-refresh flow:
    1. API returns 401 when the access token expires.
    2. Axios response interceptor calls GET /auth/refresh (cookie sent automatically).
    3. Server validates the refresh token, rotates it, and returns a new access token.
    4. Interceptor saves the new access token to localStorage and retries the original request seamlessly.

Useful bits (in the code)
* Server
    * src/auth/auth.service.ts – signs access/refresh with separate secrets (JWT_ACCESS_SECRET, JWT_REFRESH_SECRET), sets the httpOnly cookie, exposes refresh & logout.
    * src/auth/jwt.guard.ts – verifies access tokens for protected routes.
    * src/main.ts – enables CORS with credentials and uses cookie-parser.
* Client
    * src/api.ts – axios instance with:
        * withCredentials: true
        * access token persistence in localStorage
        * 401 interceptor → /auth/refresh → retry original request
    * src/pages/LoginPage.tsx – login/register sets the token.
    * src/App.tsx – logout clears token and cookie (via /auth/logout).

Security notes (for learning)
* Keeping the refresh token in an httpOnly cookie is more secure than localStorage; the access token is short-lived and can be kept in memory or localStorage for this tutorial. In production, consider:
    * HTTPS + secure: true on cookies
    * CSRF protections for cookie flows (same-site or token-based)
    * Storing only the access token in memory (not localStorage) if possible

Next steps (if required):
* Add role-based auth (admin/basic).
* Add validation (class-validator) and proper DTOs.
* Swap Tailwind/MUI balance or convert the modal to a separate route.
* Add docker-compose for local MongoDB.
