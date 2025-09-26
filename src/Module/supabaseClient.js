// supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://pborjgbrtacofttrzywj.supabase.com';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBib3JqZ2JydGFjb2Z0dHJ6eXdqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDgyNjU5MjMsImV4cCI6MjA2Mzg0MTkyM30.wYMb2QCQl1UhoNrtR1Vc35hECifl55svjlM6VJDA84c';
//12null
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
