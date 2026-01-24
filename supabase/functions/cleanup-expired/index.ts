import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey)

    // Get all expired transfers
    const { data: expiredTransfers, error: fetchError } = await supabase
      .from('file_transfers')
      .select('id, file_path')
      .lt('expires_at', new Date().toISOString())

    if (fetchError) {
      console.error('Error fetching expired transfers:', fetchError)
      throw fetchError
    }

    console.log(`Found ${expiredTransfers?.length || 0} expired transfers`)

    if (expiredTransfers && expiredTransfers.length > 0) {
      // Delete files from storage
      const filePaths = expiredTransfers.map(t => t.file_path)
      const { error: storageError } = await supabase.storage
        .from('transfers')
        .remove(filePaths)

      if (storageError) {
        console.error('Error deleting files from storage:', storageError)
      }

      // Delete records from database
      const ids = expiredTransfers.map(t => t.id)
      const { error: deleteError } = await supabase
        .from('file_transfers')
        .delete()
        .in('id', ids)

      if (deleteError) {
        console.error('Error deleting transfer records:', deleteError)
        throw deleteError
      }

      console.log(`Successfully cleaned up ${expiredTransfers.length} expired transfers`)
    }

    return new Response(
      JSON.stringify({ 
        success: true, 
        cleaned: expiredTransfers?.length || 0 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )
  } catch (error: unknown) {
    console.error('Cleanup error:', error)
    const message = error instanceof Error ? error.message : 'Unknown error'
    return new Response(
      JSON.stringify({ error: message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500 
      }
    )
  }
})