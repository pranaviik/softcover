export default function CurrentBookCard() {
  // fake data for now
  const book = {
    title: "Book Title",
    author: "Author",
    totalPages: 312,
    currentPage: 143,
    startDate: "Jan 3, 2026",
    daysReading: 11,
  }

  const progressPercent =
    (book.currentPage / book.totalPages) * 100

  return (
    <section className="bg-background rounded-2xl p-6 shadow-sm">
      <div className="flex gap-5">
        {/* Book cover placeholder */}
        <div className="w-24 h-36 bg-muted rounded-lg" />

        {/* Book info */}
        <div className="flex-1">
          <h2 className="text-xl font-semibold">
            {book.title}
          </h2>

          <p className="text-muted text-sm mb-4">
            {book.author}
          </p>

          <p className="text-sm mb-4">
            Started {book.startDate} • Day {book.daysReading}
          </p>

          {/* Progress */}
          <div>
            <div className="h-1 bg-muted/30 rounded-full">
              <div
                className="h-1 bg-accent rounded-full"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <p className="text-sm mt-2">
              Page {book.currentPage} / {book.totalPages}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
