import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";

import Notes from './Notes.client';
import { fetchNotes } from '@/lib/api';

