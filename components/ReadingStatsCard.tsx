export default function ReadingStatsCard(){
    return(
        <section className="bg-background rounded-2xl border border-muted/30 p-6">
         <div className="flex gap-5">
             <div className="flex-1">
                 <h2 className="text-xl font-semibold">
                    Reading Stats
                    </h2>
            <ul className="text-sm mb-4">
                <li>Total sessions</li>
                <li>Total reading time</li>
                <li>Last read</li>
            </ul>
        </div>
      </div>
        </section>
    )
}