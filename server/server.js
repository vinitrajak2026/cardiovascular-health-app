import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
// Support the existing root .env and server/.env; values never leave this server.
const serverDirectory = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(serverDirectory, '..', '.env') });
dotenv.config({ path: join(serverDirectory, '.env'), override: true });
const app = express(); app.use(cors()); app.use(express.json({limit:'10kb'}));
const safety = ' SymDiaThe Web provides educational health information and does not replace professional medical advice, diagnosis, or treatment.';
app.post('/api/chat', async (req,res) => {
 const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
 if (!message) return res.status(400).json({reply:'Please enter a cardiovascular health question.'});
 if (message.length > 800) return res.status(400).json({reply:'Please keep your question under 800 characters.'});
 if (/do i have|diagnose|dose|dosage|stop (my )?medication/i.test(message)) return res.json({reply:'I cannot diagnose a medical condition or advise on medicines. Symptoms can have many causes, so a qualified healthcare professional can assess your concerns.' + safety});
 if (!process.env.AI_API_KEY) return res.status(503).json({reply:'The AI service is not configured yet. You can still explore the educational pages and quick questions.'});
 try { const r = await fetch(process.env.AI_API_URL || 'https://api.openai.com/v1/chat/completions',{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${process.env.AI_API_KEY}`},body:JSON.stringify({model:process.env.AI_MODEL || 'gpt-4o-mini',messages:[{role:'system',content:'Give simple, concise educational information only about cardiovascular health. Never diagnose, prescribe, give doses, or replace a clinician. Encourage urgent professional care for concerning symptoms.'},{role:'user',content:message}],max_tokens:250})}); if(!r.ok) throw new Error('provider'); const d=await r.json(); res.json({reply:(d.choices?.[0]?.message?.content || 'I could not prepare a reply.') + safety}); } catch {res.status(502).json({reply:'The AI service is temporarily unavailable. For personal medical concerns, please contact a qualified healthcare professional.'});}
});
app.listen(process.env.PORT || 3001,()=>console.log(`SymDiaThe AI server running (AI key configured: ${Boolean(process.env.AI_API_KEY)})`));
