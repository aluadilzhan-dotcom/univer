
import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  TextInput,
  Image,
  ActivityIndicator,
  Linking,
} from 'react-native';

import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

type Book = {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  edition_count?: number;
};

type SearchResponse = {
  docs?: Book[];
  numFound?: number;
  num_found?: number;
};

export default function Library({
  onBack,
}: {
  onBack: () => void;
}) {
  const [search, setSearch] = useState('');
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  // Бұрын ізделген нәтижелерді сақтау
  const [cache, setCache] = useState<Record<string, Book[]>>({});

  // Мұқабасы ашылмаған кітаптарды белгілеу
  const [failedCovers, setFailedCovers] =
    useState<Record<string, boolean>>({});

  // Open Library API
  const searchBooks = async (searchTerm?: string) => {
    const term = (searchTerm ?? search).trim();

    if (!term) {
      setError('Іздеу үшін кітап атауын енгізіңіз.');
      return;
    }

    const cacheKey = term.toLowerCase();

    // Егер іздеу бұрын орындалса, сақталған нәтижені көрсету
    if (cache[cacheKey]) {
      setBooks(cache[cacheKey]);
      setSearched(true);
      setError('');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSearched(true);
      setBooks([]);

      const url =
        `https://openlibrary.org/search.json?q=${encodeURIComponent(term)}` +
        '&limit=12' +
        '&fields=key,title,author_name,first_publish_year,cover_i,edition_count';

      const response = await fetch(url, {
        headers: {
          Accept: 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error('Серверден жауап алу мүмкін болмады.');
      }

      const data: SearchResponse = await response.json();

      const result = Array.isArray(data.docs)
        ? data.docs.filter(book => book.key && book.title)
        : [];

      setBooks(result);

      // Нәтижелерді кэшке сақтау
      setCache(previous => ({
        ...previous,
        [cacheKey]: result,
      }));

    } catch (error) {
      setError(
        'Кітаптарды жүктеу мүмкін болмады. Интернет байланысын тексеріңіз.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Кітаптың жеке парақшасын ашу
  const openBook = async (book: Book) => {
    try {
      const url = `https://openlibrary.org${book.key}`;
      await Linking.openURL(url);
    } catch {
      setError('Кітап парақшасын ашу мүмкін болмады.');
    }
  };

  const suggestions = [
    'Python',
    'Бағдарламалау',
    'Математика',
    'Ақпараттық жүйелер',
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>

        <Text style={styles.title}>Кітапхана</Text>
      </View>

      {/* DESCRIPTION */}
      <View style={styles.banner}>
        <Feather name="book-open" size={32} color="#FFF" />

        <Text style={styles.bannerTitle}>
          Электронды кітапхана
        </Text>

        <Text style={styles.bannerText}>
          Кітаптарды іздеп, авторлар мен басылымдар туралы ақпарат алыңыз.
        </Text>
      </View>

      {/* SEARCH */}
      <Text style={styles.heading}>Кітап іздеу</Text>

      <View style={styles.searchBox}>
        <Feather name="search" size={21} color="#888" />

        <TextInput
          style={styles.input}
          placeholder="Кітап атауын енгізіңіз..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={() => searchBooks()}
          returnKeyType="search"
        />

        {search.length > 0 && (
          <Pressable onPress={() => setSearch('')}>
            <Feather name="x-circle" size={19} color="#999" />
          </Pressable>
        )}
      </View>

      <Pressable
        style={[
          styles.searchButton,
          loading && { opacity: 0.6 },
        ]}
        onPress={() => searchBooks()}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFF" />
        ) : (
          <>
            <Feather name="search" size={18} color="#FFF" />
            <Text style={styles.searchButtonText}>Іздеу</Text>
          </>
        )}
      </Pressable>

      {/* SUGGESTIONS */}
      <Text style={styles.subheading}>Танымал іздеу</Text>

      <View style={styles.suggestions}>
        {suggestions.map((item, index) => (
          <Pressable
            key={index}
            style={styles.suggestion}
            onPress={() => {
              setSearch(item);
              searchBooks(item);
            }}
            disabled={loading}
          >
            <Text style={styles.suggestionText}>{item}</Text>
          </Pressable>
        ))}
      </View>

      {/* LOADING */}
      {loading && (
        <View style={styles.messageBox}>
          <ActivityIndicator size="large" color={PURPLE} />
          <Text style={styles.messageText}>
            Кітаптар ізделуде...
          </Text>
        </View>
      )}

      {/* ERROR */}
      {!!error && !loading && (
        <View style={styles.errorBox}>
          <Feather name="alert-circle" size={22} color="#D9534F" />
          <Text style={styles.errorText}>{error}</Text>

          <Pressable
            onPress={() => searchBooks()}
            style={styles.retryButton}
          >
            <Text style={styles.retryText}>Қайта іздеу</Text>
          </Pressable>
        </View>
      )}

      {/* RESULTS */}
      {!loading && !error && searched && (
        <Text style={styles.subheading}>
          Табылған кітаптар: {books.length}
        </Text>
      )}

      {!loading && !error && books.length > 0 && (
        <View>
          {books.map((book) => (
            <Pressable
              key={book.key}
              style={styles.bookCard}
              onPress={() => openBook(book)}
            >
              {/* BOOK COVER */}
              <View style={styles.coverBox}>
                {book.cover_i && !failedCovers[book.key] ? (
                  <Image
                    source={{
                      uri: `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`,
                    }}
                    style={styles.cover}
                    resizeMode="cover"
                    onError={() =>
                      setFailedCovers(previous => ({
                        ...previous,
                        [book.key]: true,
                      }))
                    }
                  />
                ) : (
                  <View style={styles.noCover}>
                    <Feather
                      name="book-open"
                      size={35}
                      color={PURPLE}
                    />
                    <Text style={styles.noCoverText}>
                      Мұқаба жоқ
                    </Text>
                  </View>
                )}
              </View>

              {/* BOOK INFORMATION */}
              <View style={styles.bookInfo}>
                <Text style={styles.bookTitle}>
                  {book.title}
                </Text>

                <Text style={styles.author}>
                  Автор:
                </Text>

                <Text style={styles.authorName}>
                  {book.author_name?.slice(0, 2).join(', ') ||
                    'Автор көрсетілмеген'}
                </Text>

                {book.first_publish_year && (
                  <Text style={styles.year}>
                    Шыққан жылы: {book.first_publish_year}
                  </Text>
                )}

                {book.edition_count && (
                  <Text style={styles.editions}>
                    Басылым саны: {book.edition_count}
                  </Text>
                )}

                <View style={styles.openRow}>
                  <Text style={styles.openText}>
                    Кітапты ашу
                  </Text>
                  <Feather
                    name="external-link"
                    size={15}
                    color={PURPLE}
                  />
                </View>
              </View>
            </Pressable>
          ))}
        </View>
      )}

      {/* EMPTY */}
      {!loading && !error && searched && books.length === 0 && (
        <View style={styles.messageBox}>
          <Feather name="book" size={35} color="#AAA" />
          <Text style={styles.emptyTitle}>
            Кітап табылмады
          </Text>
          <Text style={styles.messageText}>
            Басқа атаумен іздеп көріңіз.
          </Text>
        </View>
      )}

      {/* INITIAL INFO */}
      {!searched && (
        <View style={styles.initialBox}>
          <Feather name="search" size={30} color={PURPLE} />
          <Text style={styles.initialTitle}>
            Кітап іздеуді бастаңыз
          </Text>
          <Text style={styles.initialText}>
            Іздейтін кітаптың атауын жазыңыз немесе танымал іздеудің бірін таңдаңыз.
          </Text>
        </View>
      )}

      {/* API SOURCE */}
      <Text style={styles.source}>
        Дереккөз: Open Library
      </Text>

      <View style={{ height: 35 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7FA',
    paddingHorizontal: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginTop: 35,
    marginBottom: 25,
  },

  backButton: {
    padding: 3,
  },

  title: {
    fontSize: 23,
    fontWeight: '700',
    color: '#222',
  },

  banner: {
    backgroundColor: PURPLE,
    padding: 22,
    borderRadius: 20,
    marginBottom: 27,
  },

  bannerTitle: {
    color: '#FFF',
    fontSize: 21,
    fontWeight: '700',
    marginTop: 13,
  },

  bannerText: {
    color: '#F3E5EF',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },

  heading: {
    fontSize: 18,
    fontWeight: '700',
    color: '#222',
    marginBottom: 13,
  },

  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF',
    borderRadius: 14,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: '#EEE',
  },

  input: {
    flex: 1,
    marginLeft: 10,
    paddingVertical: 16,
    color: '#222',
    fontSize: 14,
  },

  searchButton: {
    backgroundColor: PURPLE,
    borderRadius: 14,
    padding: 15,
    marginTop: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },

  searchButtonText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 15,
  },

  subheading: {
    color: '#222',
    fontSize: 17,
    fontWeight: '700',
    marginTop: 25,
    marginBottom: 14,
  },

  suggestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
    marginTop: 15,
  },

  suggestion: {
    backgroundColor: '#F5EAF2',
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 20,
  },

  suggestionText: {
    color: PURPLE,
    fontSize: 12,
    fontWeight: '600',
  },

  bookCard: {
    backgroundColor: '#FFF',
    borderRadius: 17,
    padding: 13,
    marginBottom: 13,
    flexDirection: 'row',
    gap: 14,
    minHeight: 160,
  },

  coverBox: {
    width: 100,
    height: 145,
    backgroundColor: '#F5EAF2',
    borderRadius: 10,
    overflow: 'hidden',
  },

  cover: {
    width: '100%',
    height: '100%',
  },

  noCover: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  noCoverText: {
    color: '#999',
    fontSize: 10,
  },

  bookInfo: {
    flex: 1,
    justifyContent: 'center',
  },

  bookTitle: {
    color: '#222',
    fontSize: 15,
    fontWeight: '700',
    lineHeight: 21,
  },

  author: {
    color: '#999',
    fontSize: 11,
    marginTop: 9,
  },

  authorName: {
    color: '#555',
    fontSize: 12,
    marginTop: 3,
  },

  year: {
    color: '#888',
    fontSize: 11,
    marginTop: 7,
  },

  editions: {
    color: '#888',
    fontSize: 11,
    marginTop: 4,
  },

  openRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
  },

  openText: {
    color: PURPLE,
    fontSize: 12,
    fontWeight: '700',
  },

  messageBox: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
    marginTop: 15,
  },

  messageText: {
    color: '#888',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 10,
  },

  errorBox: {
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 15,
    marginTop: 22,
    gap: 10,
  },

  errorText: {
    color: '#D9534F',
    textAlign: 'center',
    fontSize: 13,
  },

  retryButton: {
    backgroundColor: '#F5EAF2',
    paddingVertical: 10,
    paddingHorizontal: 17,
    borderRadius: 10,
  },

  retryText: {
    color: PURPLE,
    fontWeight: '700',
  },

  emptyTitle: {
    color: '#333',
    fontSize: 17,
    fontWeight: '700',
    marginTop: 12,
  },

  initialBox: {
    alignItems: 'center',
    backgroundColor: '#FFF',
    padding: 25,
    borderRadius: 18,
    marginTop: 28,
  },

  initialTitle: {
    color: '#222',
    fontSize: 16,
    fontWeight: '700',
    marginTop: 13,
  },

  initialText: {
    color: '#888',
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 8,
  },

  source: {
    color: '#AAA',
    fontSize: 11,
    textAlign: 'center',
    marginTop: 25,
  },
});
