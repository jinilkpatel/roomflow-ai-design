// Deno runtime types (available in Supabase Edge Functions)
declare const Deno: {
  env: {
    get(key: string): string | undefined;
  };
};

// @ts-ignore - Deno runtime imports
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
// @ts-ignore - Deno runtime imports
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.7.1";
// @ts-ignore - Deno runtime imports
import Replicate from "https://esm.sh/replicate@0.25.2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  
  try {
    // Log request details for debugging
    console.log("Request method:", req.method);
    console.log("Request URL:", req.url);
    const authHeader = req.headers.get("Authorization");
    const apikeyHeader = req.headers.get("apikey");
    console.log("Auth header present:", !!authHeader);
    console.log("Apikey header present:", !!apikeyHeader);
    
    const { imageUrl, prompt, transformationId } = await req.json();
    console.log("Received:", { imageUrl, prompt, transformationId });

    if (!imageUrl || !prompt || !transformationId) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 400,
        }
      );
    }

    // Initialize Replicate
    const replicateToken = Deno.env.get("REPLICATE_API_TOKEN");
    if (!replicateToken) {
      return new Response(
        JSON.stringify({ error: "REPLICATE_API_TOKEN secret is not set" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 500,
        }
      );
    }
    const replicate = new Replicate({
      auth: replicateToken,
    });

    // Initialize Supabase client
    // SUPABASE_URL is automatically provided by Supabase
    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    if (!supabaseUrl) {
      return new Response(
        JSON.stringify({ error: "SUPABASE_URL is not available" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 500,
        }
      );
    }
    // Use SERVICE_ROLE_KEY (without SUPABASE_ prefix) as secret name
    const supabaseServiceKey = Deno.env.get("SERVICE_ROLE_KEY") || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseServiceKey) {
      return new Response(
        JSON.stringify({ error: "SERVICE_ROLE_KEY secret is not set" }),
        {
          headers: { ...corsHeaders, "Content-Type": "application/json" },
          status: 500,
        }
      );
    }
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    console.log("Starting room transformation for:", transformationId);
    console.log("Image URL:", imageUrl);
    console.log("Prompt:", prompt);

    // Create webhook URL for status updates
    const webhookUrl = `${supabaseUrl}/functions/v1/replicate-webhook`;

    // Call Replicate API for room transformation
    const prediction = await replicate.predictions.create({
      version:
        "76604baddc85b1b4616e1c6475eca080da339c8875bd4996705440484a6eac38",
      input: {
        image: imageUrl,
        prompt: prompt,
      },
      webhook: webhookUrl ,
      webhook_events_filter: ["completed"],
    });

    console.log("Replicate prediction created:", prediction.id);

    // Update transformation record with prediction ID
    const { error: updateError } = await supabase
      .from("transformations")
      .update({
        replicate_prediction_id: prediction.id,
        status: "processing",
      })
      .eq("id", transformationId);

    if (updateError) {
      console.error("Error updating transformation:", updateError);
      throw updateError;
    }

    return new Response(
      JSON.stringify({
        success: true,
        predictionId: prediction.id,
        transformationId,
      }),
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 200,
      }
    );
  } catch (error: any) {
    console.error("Error in transform-room function:", error);
    const errorMessage = error?.message || error?.toString() || "Unknown error";
    return new Response(
      JSON.stringify({ 
        error: errorMessage,
        details: error?.stack || undefined
      }), 
      {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 500,
      }
    );
  }
});
