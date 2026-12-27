//region block: polyfills
(function () {
  if (typeof Math.imul === 'undefined') {
    Math.imul = function imul(a, b) {
      return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
    };
  }
}());
(function () {
  if (typeof ArrayBuffer.isView === 'undefined') {
    ArrayBuffer.isView = function (a) {
      return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
    };
  }
}());
(function () {
  if (typeof Array.prototype.fill === 'undefined') {
    // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
    Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
      // Steps 1-2.
      if (this == null) {
        throw new TypeError('this is null or not defined');
      }
      var O = Object(this); // Steps 3-5.
      var len = O.length >>> 0; // Steps 6-7.
      var start = arguments[1];
      var relativeStart = start >> 0; // Step 8.
      var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
      var end = arguments[2];
      var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
      var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
      while (k < finalValue) {
        O[k] = value;
        k++;
      }
      ; // Step 13.
      return O;
    }});
  }
  [Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
    if (typeof TypedArray.prototype.fill === 'undefined') {
      Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
    }
  });
}());
(function () {
  if (typeof Math.clz32 === 'undefined') {
    Math.clz32 = function (log, LN2) {
      return function (x) {
        var asUint = x >>> 0;
        if (asUint === 0) {
          return 32;
        }
        return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
      };
    }(Math.log, Math.LN2);
  }
}());
//endregion
globalThis['SideQuest:rules'] = function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(Exception, 'Exception', Exception$Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException$RuntimeException_init_$Create$, Exception);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException$UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException$IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException$NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException$IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException$ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException$ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException$NumberFormatException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(Error_0, 'Error', Error$Error_init_$Create$, Error);
  initMetadataForClass(NoClassDefFoundError, 'NoClassDefFoundError', VOID, Error_0);
  initMetadataForClass(ExceptionInInitializerError, 'ExceptionInInitializerError', VOID, Error_0);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException$NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException$ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(asSequence$$inlined$Sequence$1);
  initMetadataForCompanion(Char$Companion);
  initMetadataForClass(Char, 'Char');
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(Map$Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForCompanion(Enum$Companion);
  initMetadataForClass(Enum, 'Enum');
  initMetadataForCompanion(Long$Companion);
  initMetadataForClass(Long, 'Long', VOID, Number_0);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForClass(ToStringTableEntry, 'ToStringTableEntry');
  initMetadataForObject(Digit, 'Digit');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [Collection]);
  initMetadataForClass(AbstractMutableList$IteratorImpl, 'IteratorImpl');
  initMetadataForClass(AbstractMutableList$ListIteratorImpl, 'ListIteratorImpl', VOID, AbstractMutableList$IteratorImpl);
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [KtList, Collection]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [KtSet, Collection]);
  initMetadataForCompanion(ArrayList$Companion);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList$ArrayList_init_$Create$, AbstractMutableList, [KtList, Collection, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap$HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, Collection]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashSet, 'HashSet', HashSet$HashSet_init_$Create$, AbstractMutableSet, [KtSet, Collection]);
  initMetadataForCompanion(InternalHashMap$Companion);
  initMetadataForClass(InternalHashMap$Itr, 'Itr');
  initMetadataForClass(InternalHashMap$KeysItr, 'KeysItr', VOID, InternalHashMap$Itr);
  initMetadataForClass(InternalHashMap$EntriesItr, 'EntriesItr', VOID, InternalHashMap$Itr);
  initMetadataForClass(InternalHashMap$EntryRef, 'EntryRef', VOID, VOID, [Map$Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) && isInterface(entry, Map$Entry)) {
          tmp_0 = this.k5(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap$InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap$LinkedHashMap_init_$Create$, HashMap, [KtMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet$LinkedHashSet_init_$Create$, HashSet, [KtSet, Collection]);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForInterface(KClass, 'KClass');
  initMetadataForClass(KClassImpl, 'KClassImpl', VOID, VOID, [KClass]);
  initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
  initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
  initMetadataForClass(SimpleKClassImpl, 'SimpleKClassImpl', VOID, KClassImpl);
  initMetadataForObject(PrimitiveClasses, 'PrimitiveClasses');
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder$StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForCompanion(Regex$Companion);
  initMetadataForClass(Regex, 'Regex');
  initMetadataForClass(RegexOption, 'RegexOption', VOID, Enum);
  initMetadataForClass(MatchGroup, 'MatchGroup');
  initMetadataForInterface(MatchNamedGroupCollection, 'MatchNamedGroupCollection', VOID, VOID, [Collection]);
  initMetadataForClass(findNext$1$groups$1, VOID, VOID, AbstractCollection, [MatchNamedGroupCollection]);
  initMetadataForClass(findNext$1);
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForCompanion(AbstractList$Companion);
  initMetadataForCompanion(AbstractMap$Companion);
  initMetadataForCompanion(AbstractSet$Companion);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForClass(GeneratorSequence$iterator$1);
  initMetadataForClass(GeneratorSequence, 'GeneratorSequence');
  initMetadataForInterface(DropTakeSequence, 'DropTakeSequence');
  initMetadataForObject(EmptySequence, 'EmptySequence', VOID, VOID, [DropTakeSequence]);
  initMetadataForClass(TakeSequence$iterator$1);
  initMetadataForClass(TakeSequence, 'TakeSequence', VOID, VOID, [DropTakeSequence]);
  initMetadataForClass(TransformingSequence$iterator$1);
  initMetadataForClass(TransformingSequence, 'TransformingSequence');
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForCompanion(IntRange$Companion);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(IntProgression$Companion);
  initMetadataForClass(Pair, 'Pair');
  initMetadataForClass(HeartbeatPoint, 'HeartbeatPoint');
  initMetadataForObject(HeartbeatLook, 'HeartbeatLook');
  initMetadataForClass(Task, 'Task');
  initMetadataForClass(StackChange$Added, 'Added');
  initMetadataForClass(StackChange$Completed, 'Completed');
  initMetadataForClass(StackChange$Deleted, 'Deleted');
  initMetadataForClass(StackChange$Reordered, 'Reordered');
  initMetadataForCompanion(TaskStack$Companion);
  initMetadataForClass(TaskStack, 'TaskStack', TaskStack);
  initMetadataForClass(WayBack, 'WayBack', VOID, Enum);
  initMetadataForClass(WebStack, 'WebStack');
  initMetadataForClass(WebTimings, 'WebTimings');
  //endregion
  function CharSequence() {
  }
  function Number_0() {
  }
  function UnsupportedOperationException$UnsupportedOperationException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException$UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException$UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException$UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException$UnsupportedOperationException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException$UnsupportedOperationException_init_$Create$_0(message) {
    var tmp = UnsupportedOperationException$UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException$UnsupportedOperationException_init_$Create$_0);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function IllegalArgumentException$IllegalArgumentException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException$IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException$IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException$IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException$IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException$IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function NoSuchElementException$NoSuchElementException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException$NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException$NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException$NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException$NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException$NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException$NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException$NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function IllegalStateException$IllegalStateException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException$IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException$IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException$IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException$IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException$IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException$IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException$IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function RuntimeException$RuntimeException_init_$Init$($this) {
    Exception$Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException$RuntimeException_init_$Create$() {
    var tmp = RuntimeException$RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException$RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException$RuntimeException_init_$Init$_0(message, $this) {
    Exception$Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException$RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException$RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException$RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function Exception$Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception$Exception_init_$Create$() {
    var tmp = Exception$Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception$Exception_init_$Create$);
    return tmp;
  }
  function Exception$Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function ConcurrentModificationException$ConcurrentModificationException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException$ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException$ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException$ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException$ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException$ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException$ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException$ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function ArithmeticException$ArithmeticException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException$ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException$ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException$ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException$ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException$ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException$ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException$ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function NumberFormatException$NumberFormatException_init_$Init$($this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$($this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException$NumberFormatException_init_$Create$() {
    var tmp = NumberFormatException$NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException$NumberFormatException_init_$Create$);
    return tmp;
  }
  function NumberFormatException$NumberFormatException_init_$Init$_0(message, $this) {
    IllegalArgumentException$IllegalArgumentException_init_$Init$_0(message, $this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException$NumberFormatException_init_$Create$_0(message) {
    var tmp = NumberFormatException$NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException$NumberFormatException_init_$Create$_0);
    return tmp;
  }
  function NumberFormatException() {
    captureStack(this, NumberFormatException);
  }
  function Error$Error_init_$Init$($this) {
    extendThrowable($this);
    Error_0.call($this);
    return $this;
  }
  function Error$Error_init_$Create$() {
    var tmp = Error$Error_init_$Init$(objectCreate(protoOf(Error_0)));
    captureStack(tmp, Error$Error_init_$Create$);
    return tmp;
  }
  function Error$Error_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Error_0.call($this);
    return $this;
  }
  function Error$Error_init_$Init$_1(message, cause, $this) {
    extendThrowable($this, message, cause);
    Error_0.call($this);
    return $this;
  }
  function Error_0() {
    captureStack(this, Error_0);
  }
  function NoClassDefFoundError$NoClassDefFoundError_init_$Init$(message, $this) {
    Error$Error_init_$Init$_0(message, $this);
    NoClassDefFoundError.call($this);
    return $this;
  }
  function NoClassDefFoundError$NoClassDefFoundError_init_$Create$(message) {
    var tmp = NoClassDefFoundError$NoClassDefFoundError_init_$Init$(message, objectCreate(protoOf(NoClassDefFoundError)));
    captureStack(tmp, NoClassDefFoundError$NoClassDefFoundError_init_$Create$);
    return tmp;
  }
  function NoClassDefFoundError() {
    captureStack(this, NoClassDefFoundError);
  }
  function ExceptionInInitializerError$ExceptionInInitializerError_init_$Init$(cause, $this) {
    Error$Error_init_$Init$_1(null, cause, $this);
    ExceptionInInitializerError.call($this);
    return $this;
  }
  function ExceptionInInitializerError$ExceptionInInitializerError_init_$Create$(cause) {
    var tmp = ExceptionInInitializerError$ExceptionInInitializerError_init_$Init$(cause, objectCreate(protoOf(ExceptionInInitializerError)));
    captureStack(tmp, ExceptionInInitializerError$ExceptionInInitializerError_init_$Create$);
    return tmp;
  }
  function ExceptionInInitializerError() {
    captureStack(this, ExceptionInInitializerError);
  }
  function NullPointerException$NullPointerException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException$NullPointerException_init_$Create$() {
    var tmp = NullPointerException$NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException$NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function ClassCastException$ClassCastException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException$ClassCastException_init_$Create$() {
    var tmp = ClassCastException$ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException$ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function staticInitializationFailure(reason, className) {
    if (reason instanceof Error_0)
      throw reason;
    else {
      if (reason == null) {
        var tmp;
        if (className == null) {
          tmp = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp = 'class ' + className;
        }
        var tmp2_elvis_lhs = tmp;
        var message = 'Could not initialize ' + (tmp2_elvis_lhs == null ? 'file' : tmp2_elvis_lhs);
        throw NoClassDefFoundError$NoClassDefFoundError_init_$Create$(message);
      } else {
        throw ExceptionInInitializerError$ExceptionInInitializerError_init_$Create$(reason);
      }
    }
  }
  function isWhitespace(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var tmp$ret$0 = Char$toInt_impl_972ymf(_this__u8e3s4);
    return isWhitespaceImpl(tmp$ret$0);
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder$StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.f(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.f(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.f(truncated);
    }
    buffer.f(postfix);
    return buffer;
  }
  function toList(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        var tmp = emptyList();
        break;
      case 1:
        tmp = listOf(_this__u8e3s4[0]);
        break;
      default:
        // Inline function 'kotlin.collections.copyOf' call

        // Inline function 'kotlin.collections.copyOf' call

        // Inline function 'kotlin.js.asDynamic' call

        var tmp$ret$0 = _this__u8e3s4.slice();
        tmp = asList(tmp$ret$0);
        break;
    }
    return tmp;
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.g(item);
    }
    return destination;
  }
  function single(_this__u8e3s4) {
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException$NoSuchElementException_init_$Create$_0('Array is empty.');
      case 1:
        var tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Array has more than one element.');
    }
    return tmp;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder$StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.f(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.h();
    $l$loop: while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.f(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.f(truncated);
    }
    buffer.f(postfix);
    return buffer;
  }
  function firstOrNull(_this__u8e3s4) {
    return _this__u8e3s4.l() ? null : _this__u8e3s4.k(0);
  }
  function last(_this__u8e3s4) {
    if (_this__u8e3s4.l())
      throw NoSuchElementException$NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.k(get_lastIndex(_this__u8e3s4));
  }
  function lastOrNull(_this__u8e3s4) {
    return _this__u8e3s4.l() ? null : _this__u8e3s4.k(_this__u8e3s4.m() - 1 | 0);
  }
  function toMutableList(_this__u8e3s4) {
    return ArrayList$ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function drop(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return toList_0(_this__u8e3s4);
    var list;
    if (isInterface(_this__u8e3s4, Collection)) {
      var resultSize = _this__u8e3s4.m() - n | 0;
      if (resultSize <= 0)
        return emptyList();
      if (resultSize === 1)
        return listOf(last_0(_this__u8e3s4));
      list = ArrayList$ArrayList_init_$Create$_0(resultSize);
      if (isInterface(_this__u8e3s4, KtList)) {
        if (isInterface(_this__u8e3s4, RandomAccess)) {
          var inductionVariable = n;
          var last = _this__u8e3s4.m();
          if (inductionVariable < last)
            do {
              var index = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              list.g(_this__u8e3s4.k(index));
            }
             while (inductionVariable < last);
        } else {
          // Inline function 'kotlin.collections.iterator' call
          var _iterator__ex2g4s = _this__u8e3s4.n(n);
          while (_iterator__ex2g4s.i()) {
            var item = _iterator__ex2g4s.j();
            list.g(item);
          }
        }
        return list;
      }
    } else {
      list = ArrayList$ArrayList_init_$Create$();
    }
    var count = 0;
    var _iterator__ex2g4s_0 = _this__u8e3s4.h();
    while (_iterator__ex2g4s_0.i()) {
      var item_0 = _iterator__ex2g4s_0.j();
      if (count >= n)
        list.g(item_0);
      else {
        count = count + 1 | 0;
      }
    }
    return optimizeReadOnlyList(list);
  }
  function dropLast(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return take(_this__u8e3s4, coerceAtLeast(_this__u8e3s4.m() - n | 0, 0));
  }
  function plus(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList$ArrayList_init_$Create$_0(_this__u8e3s4.m() + elements.m() | 0);
      result.r(_this__u8e3s4);
      result.r(elements);
      return result;
    } else {
      var result_0 = ArrayList$ArrayList_init_$Create$_1(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.m())
        return toList_0(_this__u8e3s4);
      if (n === 1)
        return listOf(first(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList$ArrayList_init_$Create$_0(n);
    var _iterator__ex2g4s = _this__u8e3s4.h();
    $l$loop: while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      list.g(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function takeLast(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    var size = _this__u8e3s4.m();
    if (n >= size)
      return toList_0(_this__u8e3s4);
    if (n === 1)
      return listOf(last(_this__u8e3s4));
    var list = ArrayList$ArrayList_init_$Create$_0(n);
    if (isInterface(_this__u8e3s4, RandomAccess)) {
      var inductionVariable = size - n | 0;
      if (inductionVariable < size)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          list.g(_this__u8e3s4.k(index));
        }
         while (inductionVariable < size);
    } else {
      // Inline function 'kotlin.collections.iterator' call
      var _iterator__ex2g4s = _this__u8e3s4.n(size - n | 0);
      while (_iterator__ex2g4s.i()) {
        var item = _iterator__ex2g4s.j();
        list.g(item);
      }
    }
    return list;
  }
  function plus_0(_this__u8e3s4, element) {
    var result = ArrayList$ArrayList_init_$Create$_0(_this__u8e3s4.m() + 1 | 0);
    result.r(_this__u8e3s4);
    result.g(element);
    return result;
  }
  function distinct(_this__u8e3s4) {
    return toList_0(toMutableSet(_this__u8e3s4));
  }
  function toSet(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      switch (_this__u8e3s4.m()) {
        case 0:
          var tmp = emptySet();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.k(0);
          } else {
            tmp_0 = _this__u8e3s4.h().j();
          }

          tmp = setOf(tmp_0);
          break;
        default:
          tmp = toCollection_0(_this__u8e3s4, LinkedHashSet$LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.m())));
          break;
      }
      return tmp;
    }
    return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet$LinkedHashSet_init_$Create$()));
  }
  function toList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      switch (_this__u8e3s4.m()) {
        case 0:
          var tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.k(0);
          } else {
            tmp_0 = _this__u8e3s4.h().j();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
  }
  function last_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return last(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.h();
      if (!iterator.i())
        throw NoSuchElementException$NoSuchElementException_init_$Create$_0('Collection is empty.');
      var last_0 = iterator.j();
      while (iterator.i())
        last_0 = iterator.j();
      return last_0;
    }
  }
  function first(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first_0(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.h();
      if (!iterator.i())
        throw NoSuchElementException$NoSuchElementException_init_$Create$_0('Collection is empty.');
      return iterator.j();
    }
  }
  function toMutableSet(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = LinkedHashSet$LinkedHashSet_init_$Create$_0(_this__u8e3s4);
    } else {
      tmp = toCollection_0(_this__u8e3s4, LinkedHashSet$LinkedHashSet_init_$Create$());
    }
    return tmp;
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      destination.g(item);
    }
    return destination;
  }
  function toMutableList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList(_this__u8e3s4);
    return toCollection_0(_this__u8e3s4, ArrayList$ArrayList_init_$Create$());
  }
  function first_0(_this__u8e3s4) {
    if (_this__u8e3s4.l())
      throw NoSuchElementException$NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.k(0);
  }
  function asSequence(_this__u8e3s4) {
    // Inline function 'kotlin.sequences.Sequence' call
    return new asSequence$$inlined$Sequence$1(_this__u8e3s4);
  }
  function asSequence$$inlined$Sequence$1($this_asSequence) {
    this.s_1 = $this_asSequence;
  }
  protoOf(asSequence$$inlined$Sequence$1).h = function () {
    return this.s_1.h();
  };
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function take_0(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var tmp;
    if (n === 0) {
      tmp = emptySequence();
    } else {
      if (isInterface(_this__u8e3s4, DropTakeSequence)) {
        tmp = _this__u8e3s4.t(n);
      } else {
        tmp = new TakeSequence(_this__u8e3s4, n);
      }
    }
    return tmp;
  }
  function map(_this__u8e3s4, transform) {
    return new TransformingSequence(_this__u8e3s4, transform);
  }
  var Char$Companion$instance;
  function Char$Companion$getInstance() {
    Char$static_init();
    return Char$Companion$instance;
  }
  var Char$static_init_state;
  function Char$static_init() {
    var state = Char$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Char);
    }
    Char$static_init_state = 0;
    try {
      if (Char$Companion$instance == null)
        new Char$Companion();
    } catch ($p) {
      var reason = $p;
      Char$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Char$__init__impl__fq95zl(value) {
    Char$static_init();
    return value;
  }
  function Char$_get_value__jhhj6a($this) {
    return $this;
  }
  function Char$compareTo_impl_dm7mnv($this, other) {
    return Char$_get_value__jhhj6a($this) - Char$_get_value__jhhj6a(other) | 0;
  }
  function Char$compareTo_impl_dm7mnv_0($this, other) {
    var tmp = ensureNotNull(other);
    return Char$compareTo_impl_dm7mnv($this.u_1, tmp instanceof Char ? tmp.u_1 : THROW_CCE());
  }
  function Char$minus_impl_uffpsb($this, other) {
    return Char$_get_value__jhhj6a($this) - Char$_get_value__jhhj6a(other) | 0;
  }
  function Char$toInt_impl_972ymf($this) {
    return Char$_get_value__jhhj6a($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(Char$_get_value__jhhj6a($this));
  }
  function Char$equals_impl_ep056o($this, other) {
    if (!(other instanceof Char))
      return false;
    return Char$_get_value__jhhj6a($this) === Char$_get_value__jhhj6a(other.u_1);
  }
  function Char$hashCode_impl_sv5zx8($this) {
    return Char$_get_value__jhhj6a($this);
  }
  function Char$Companion() {
    Char$Companion$instance = this;
    this.v_1 = Char$__init__impl__fq95zl(0);
    this.w_1 = Char$__init__impl__fq95zl(65535);
    this.x_1 = Char$__init__impl__fq95zl(55296);
    this.y_1 = Char$__init__impl__fq95zl(56319);
    this.z_1 = Char$__init__impl__fq95zl(56320);
    this.a1_1 = Char$__init__impl__fq95zl(57343);
    this.b1_1 = Char$__init__impl__fq95zl(55296);
    this.c1_1 = Char$__init__impl__fq95zl(57343);
    this.d1_1 = 2;
    this.e1_1 = 16;
  }
  function Char(value) {
    Char$Companion$getInstance();
    this.u_1 = value;
  }
  protoOf(Char).f1 = function (other) {
    return Char$compareTo_impl_dm7mnv(this.u_1, other);
  };
  protoOf(Char).g1 = function (other) {
    return Char$compareTo_impl_dm7mnv_0(this, other);
  };
  protoOf(Char).toString = function () {
    return toString(this.u_1);
  };
  protoOf(Char).equals = function (other) {
    return Char$equals_impl_ep056o(this.u_1, other);
  };
  protoOf(Char).hashCode = function () {
    return Char$hashCode_impl_sv5zx8(this.u_1);
  };
  function Collection() {
  }
  function KtSet() {
  }
  function KtList() {
  }
  function Map$Entry() {
  }
  function KtMap() {
  }
  var Enum$Companion$instance;
  function Enum$Companion() {
  }
  function Enum(name, ordinal) {
    this.o1_1 = name;
    this.p1_1 = ordinal;
  }
  protoOf(Enum).q1 = function (other) {
    return compareTo(this.p1_1, other.p1_1);
  };
  protoOf(Enum).g1 = function (other) {
    var tmp = ensureNotNull(other);
    return this.q1(tmp instanceof Enum ? tmp : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.o1_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  var Long$Companion$instance;
  function Long$Companion$getInstance() {
    Long$static_init();
    return Long$Companion$instance;
  }
  var Long$static_init_state;
  function Long$static_init() {
    var state = Long$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Long);
    }
    Long$static_init_state = 0;
    try {
      if (Long$Companion$instance == null)
        new Long$Companion();
    } catch ($p) {
      var reason = $p;
      Long$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Long$Companion() {
    Long$Companion$instance = this;
    this.r1_1 = new Long(0, -2147483648);
    this.s1_1 = new Long(-1, 2147483647);
    this.t1_1 = 8;
    this.u1_1 = 64;
  }
  function Long(low, high) {
    Long$Companion$getInstance();
    Long$static_init();
    Number_0.call(this);
    this.v1_1 = low;
    this.w1_1 = high;
  }
  protoOf(Long).x1 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).g1 = function (other) {
    var tmp = ensureNotNull(other);
    return this.x1(tmp instanceof Long ? tmp : THROW_CCE());
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode(this);
  };
  protoOf(Long).valueOf = function () {
    return toNumber(this);
  };
  function FunctionAdapter() {
  }
  function charArrayOf(arr) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(arr);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    var value = isNaN_0(obj) ? NaN : obj;
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((value | 0) === value) {
      return numberToInt(value);
    }
    get_bufFloat64()[0] = value;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    var state = properties_initialized_bitUtils_kt_i2bo3e;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_bitUtils_kt_i2bo3e = 0;
    try {
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    } catch ($p) {
      var reason = $p;
      properties_initialized_bitUtils_kt_i2bo3e = 2;
      staticInitializationFailure(reason);
    }
  }
  var ToStringTable;
  function compare(_this__u8e3s4, other) {
    if (_this__u8e3s4.w1_1 === other.w1_1) {
      return uintCompare(_this__u8e3s4.v1_1, other.v1_1);
    } else {
      return _this__u8e3s4.w1_1 < other.w1_1 ? -1 : 1;
    }
  }
  function convertToInt(_this__u8e3s4) {
    return _this__u8e3s4.v1_1;
  }
  function toNumber(_this__u8e3s4) {
    // Inline function 'kotlin.uintToDouble' call
    return _this__u8e3s4.w1_1 * 4.294967296E9 + (_this__u8e3s4.v1_1 >>> 0);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    var low = _this__u8e3s4.v1_1;
    var high = _this__u8e3s4.w1_1;
    if (low >> 31 === high) {
      // Inline function 'kotlin.js.internal.boxedLong.jsToString' call
      return low.toString(radix);
    } else if (((high ^ high >> 10) & -2097152) === 0) {
      // Inline function 'kotlin.js.internal.boxedLong.jsToString' call
      return toNumber(_this__u8e3s4).toString(radix);
    } else {
      if (high >= 0) {
        return ulongToStringLarge(_this__u8e3s4, radix);
      } else {
        return '-' + ulongToStringLarge(negate(_this__u8e3s4), radix);
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.internal.boxedLong.bothZero' call
    return (_this__u8e3s4.w1_1 ^ other.w1_1 | _this__u8e3s4.v1_1 ^ other.v1_1) === 0;
  }
  function hashCode(l) {
    return l.v1_1 ^ l.w1_1;
  }
  function ToStringTableEntry(w, d, mHat, paddingZeros) {
    this.z1_1 = w;
    this.a2_1 = d;
    this.b2_1 = mHat;
    this.c2_1 = paddingZeros;
  }
  function makeToStringTable() {
    // Inline function 'kotlin.arrayOfNulls' call
    var r = Array(37);
    var inductionVariable = 2;
    if (inductionVariable <= 36)
      do {
        var base = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var barrier = 1073741824 / base | 0;
        var d = base;
        var w = 1;
        var paddingZeros = '0';
        while (d <= barrier) {
          d = imul(d, base);
          w = w + 1 | 0;
          paddingZeros = paddingZeros + '0';
        }
        var mHat = 1.0 / d + 2.6469779601696886E-23;
        r[base] = new ToStringTableEntry(w, d, mHat, paddingZeros);
      }
       while (inductionVariable <= 36);
    return r;
  }
  function ulongToStringLarge(value, base) {
    var entry = ensureNotNull(ToStringTable[base]);
    var d = entry.a2_1;
    var aHat = ulongToDouble(value);
    // Inline function 'kotlin.math.floor' call
    var x = aHat * entry.b2_1;
    var qHat = Math.floor(x);
    var tmp = convertToInt(value);
    // Inline function 'kotlin.js.internal.boxedLong.jsToInt32' call
    var tmp$ret$1 = qHat | 0;
    var rHat = tmp - imul(d, tmp$ret$1) | 0;
    if (rHat < 0) {
      qHat = qHat - 1.0;
      rHat = rHat + d | 0;
    }
    // Inline function 'kotlin.js.internal.boxedLong.jsToString' call
    var qStr = qHat.toString(base);
    // Inline function 'kotlin.js.internal.boxedLong.jsToString' call
    var rStr = rHat.toString(base);
    return qStr + substring(entry.c2_1, rStr.length) + rStr;
  }
  function negate(_this__u8e3s4) {
    var rlow = -_this__u8e3s4.v1_1 | 0;
    // Inline function 'kotlin.js.internal.boxedLong.boolToInt' call
    var rhigh = (-_this__u8e3s4.w1_1 | 0) - (!(rlow === 0) | 0) | 0;
    return new Long(rlow, rhigh);
  }
  function ulongToDouble(value) {
    var tmp0 = convertToInt(value);
    // Inline function 'kotlin.js.internal.boxedLong.toUnsignedNumber' call
    // Inline function 'kotlin.uintToDouble' call
    // Inline function 'kotlin.uintToDouble' call
    return (convertToInt(shiftRightUnsigned(value, 32)) >>> 0) * 4.294967296E9 + (tmp0 >>> 0);
  }
  function shiftRightUnsigned(_this__u8e3s4, numBits) {
    if ((numBits & 32) === 0) {
      return new Long(_this__u8e3s4.v1_1 >>> numBits | 0 | _this__u8e3s4.w1_1 << 1 << (31 - numBits | 0), _this__u8e3s4.w1_1 >>> numBits | 0);
    } else {
      return new Long(_this__u8e3s4.w1_1 >>> numBits | 0, 0);
    }
  }
  function isLongArray(a) {
    return isJsArray(a) && a.$type$ === 'LongArray';
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      tmp = charCodeAt(a, index);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charCodeAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.charCodeAt(index);
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function charSequenceSubSequence(a, startIndex, endIndex) {
    var tmp;
    if (isString(a)) {
      tmp = substring_0(a, startIndex, endIndex);
    } else {
      tmp = a.c(startIndex, endIndex);
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function contentEqualsInternal(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    // Inline function 'kotlin.js.asDynamic' call
    var b = other;
    if (a === b)
      return true;
    if (a == null || b == null || !isArrayish(b) || a.length != b.length)
      return false;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals(a[i], b[i])) {
          return false;
        }
      }
       while (inductionVariable < last);
    return true;
  }
  function contentHashCodeInternal(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    if (a == null)
      return 0;
    var result = 1;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        result = imul(result, 31) + hashCode_0(a[i]) | 0;
      }
       while (inductionVariable < last);
    return result;
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo(a, b) {
    switch (typeof a) {
      case 'number':
        var tmp;
        if (typeof b === 'number') {
          tmp = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp = doubleCompareTo(a, toNumber(b));
          } else {
            tmp = primitiveCompareTo(a, b);
          }
        }

        var tmp_0 = tmp;
        break;
      case 'string':
      case 'boolean':
      case 'bigint':
        tmp_0 = primitiveCompareTo(a, b);
        break;
      default:
        tmp_0 = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp_0;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.g1(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = 1 / obj1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    if (isCallableReference(obj1) && isCallableReference(obj2)) {
      if (obj1 === obj2)
        return true;
      if (obj1.$id != obj2.$id)
        return false;
      if (obj1.$flags != obj2.$flags)
        return false;
      if (obj1.$arity != obj2.$arity)
        return false;
      if (obj1.$bound == null && obj2.$bound == null)
        return true;
      if (obj1.$bound === obj2.$bound)
        return true;
      if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
        return false;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound1 = obj1.$bound;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound2 = obj2.$bound;
      return contentEqualsInternal(bound1, bound2);
    }
    return obj1 === obj2;
  }
  function hashCode_0(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    switch (typeOf) {
      case 'object':
        var tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getCallableReferenceHashCode(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    var hash = obj.$flags;
    hash = imul(31, hash) + hashCode_0(obj.$id) | 0;
    var tmp = imul(31, hash);
    var tmp0_elvis_lhs = obj.$arity;
    // Inline function 'kotlin.js.unsafeCast' call
    hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
    var bound = obj.$bound;
    if (bound != null && isJsArray(bound)) {
      // Inline function 'kotlin.js.unsafeCast' call
      var boundArray = bound;
      hash = imul(31, hash) + contentHashCodeInternal(boundArray) | 0;
    }
    return hash;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shift32 = BigInt(32);
    var shift64 = BigInt(64);
    var mask = BigInt(4.294967295E9);
    var bigintZero = BigInt(0);
    var hashCode = 0;
    var bigNumber = value;
    var endValue = value < bigintZero ? BigInt(-1) : bigintZero;
    while (!(bigNumber === endValue)) {
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var this_0 = bigNumber & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var low = Number(this_0);
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var this_1 = bigNumber >> shift32 & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var high = Number(this_1);
      hashCode = hashCode ^ low ^ high;
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bigNumber = bigNumber >> shift64;
    }
    return hashCode;
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function unboxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException$IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function THROW_NPE() {
    throw NullPointerException$NullPointerException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException$ClassCastException_init_$Create$();
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function jsGenerateInterfaceSymbol() {
    return generateInterfaceSymbolById();
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    var prototype = ctor.prototype;
    if (!(interfaces == null)) {
      var inductionVariable = 0;
      var last = interfaces.length;
      while (inductionVariable < last) {
        var i = interfaces[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        Object.assign(prototype, i.prototype);
        prototype[i.Symbol] = true;
      }
    }
    if (kind === 'interface') {
      ctor.Symbol = generateInterfaceSymbolById();
    }
  }
  function generateInterfaceSymbolById() {
    return '#__interface_' + generateInterfaceId();
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity);
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = convertToInt(a);
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function staticInitializationFailureWithClassName(ctor) {
    var tmp1_safe_receiver = ctor == null ? null : ctor.$metadata$;
    staticInitializationFailure(null, tmp1_safe_receiver == null ? null : tmp1_safe_receiver.simpleName);
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isCallableReference(value) {
    return typeof value === 'function' && value.$flags != null && value.$arity != null;
  }
  function isInterface(obj, iface) {
    return obj[iface.Symbol] === true;
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function isBooleanArray(a) {
    return isJsArray(a) && a.$type$ === 'BooleanArray';
  }
  function isByteArray(a) {
    // Inline function 'kotlin.js.jsInstanceOf' call
    return a instanceof Int8Array;
  }
  function isShortArray(a) {
    // Inline function 'kotlin.js.jsInstanceOf' call
    return a instanceof Int16Array;
  }
  function isCharArray(a) {
    var tmp;
    // Inline function 'kotlin.js.jsInstanceOf' call
    if (a instanceof Uint16Array) {
      tmp = a.$type$ === 'CharArray';
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isIntArray(a) {
    // Inline function 'kotlin.js.jsInstanceOf' call
    return a instanceof Int32Array;
  }
  function isFloatArray(a) {
    // Inline function 'kotlin.js.jsInstanceOf' call
    return a instanceof Float32Array;
  }
  function isDoubleArray(a) {
    // Inline function 'kotlin.js.jsInstanceOf' call
    return a instanceof Float64Array;
  }
  var VOID;
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function digitToIntImpl(code) {
    var index = binarySearchRange(Digit$getInstance().d2_1, code);
    var diff = code - Digit$getInstance().d2_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  var Digit$instance;
  function Digit$getInstance() {
    if (Digit$instance == null)
      new Digit();
    return Digit$instance;
  }
  function Digit() {
    Digit$instance = this;
    // Inline function 'kotlin.intArrayOf' call
    this.d2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296, 66720, 68912, 69734, 69872, 69942, 70096, 70384, 70736, 70864, 71248, 71360, 71472, 71904, 72016, 72784, 73040, 73120, 92768, 93008, 120782, 120792, 120802, 120812, 120822, 123200, 123632, 125264, 130032]);
  }
  function isWhitespaceImpl(code) {
    return (9 <= code ? code <= 13 : false) || (28 <= code ? code <= 32 : false) || code === 160 || (code > 4096 && (code === 5760 || (8192 <= code ? code <= 8202 : false) || code === 8232 || code === 8233 || code === 8239 || code === 8287 || code === 12288));
  }
  function Comparator() {
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function isNaN_0(_this__u8e3s4) {
    return Number.isNaN(_this__u8e3s4);
  }
  var Unit$instance;
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  function uintCompare(v1, v2) {
    var tmp;
    if (v1 === v2) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.uintToDouble' call
      // Inline function 'kotlin.uintToDouble' call
      if (v1 >>> 0 < v2 >>> 0) {
        tmp = -1;
      } else {
        tmp = 1;
      }
    }
    return tmp;
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function listOf(element) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [element];
    return new ArrayList(tmp$ret$0);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).r = function (elements) {
    this.e2();
    var modified = false;
    var _iterator__ex2g4s = elements.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      if (this.g(element))
        modified = true;
    }
    return modified;
  };
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).e2 = function () {
  };
  function AbstractMutableList$IteratorImpl($outer) {
    this.h2_1 = $outer;
    this.f2_1 = 0;
    this.g2_1 = -1;
  }
  protoOf(AbstractMutableList$IteratorImpl).i = function () {
    return this.f2_1 < this.h2_1.m();
  };
  protoOf(AbstractMutableList$IteratorImpl).j = function () {
    if (!this.i())
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.f2_1;
    this.f2_1 = _unary__edvuaz + 1 | 0;
    this.g2_1 = _unary__edvuaz;
    return this.h2_1.k(this.g2_1);
  };
  function AbstractMutableList$ListIteratorImpl($outer, index) {
    this.l2_1 = $outer;
    AbstractMutableList$IteratorImpl.call(this, $outer);
    AbstractList$Companion$instance.n2(index, this.l2_1.m());
    this.f2_1 = index;
  }
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.o2_1 = 0;
  }
  protoOf(AbstractMutableList).g = function (element) {
    this.e2();
    this.p2(this.m(), element);
    return true;
  };
  protoOf(AbstractMutableList).h = function () {
    return new AbstractMutableList$IteratorImpl(this);
  };
  protoOf(AbstractMutableList).h1 = function (element) {
    return this.r2(element) >= 0;
  };
  protoOf(AbstractMutableList).r2 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.h();
      while (_iterator__ex2g4s.i()) {
        var item = _iterator__ex2g4s.j();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMutableList).n = function (index) {
    return new AbstractMutableList$ListIteratorImpl(this, index);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) && isInterface(other, KtList)))
      return false;
    return AbstractList$Companion$instance.s2(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return AbstractList$Companion$instance.t2(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.w2_1 = null;
    this.x2_1 = null;
  }
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) && isInterface(other, KtSet)))
      return false;
    return AbstractSet$Companion$instance.c3(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return AbstractSet$Companion$instance.d3(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  var ArrayList$Companion$instance;
  function ArrayList$Companion$getInstance() {
    ArrayList$static_init();
    return ArrayList$Companion$instance;
  }
  var ArrayList$static_init_state;
  function ArrayList$static_init() {
    var state = ArrayList$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(ArrayList);
    }
    ArrayList$static_init_state = 0;
    try {
      if (ArrayList$Companion$instance == null)
        new ArrayList$Companion();
    } catch ($p) {
      var reason = $p;
      ArrayList$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function ArrayList$Companion() {
    ArrayList$Companion$instance = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList$ArrayList_init_$Create$_0(0);
    this_0.q_1 = true;
    this.e3_1 = this_0;
  }
  function ArrayList$ArrayList_init_$Init$($this) {
    ArrayList$static_init();
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList$ArrayList_init_$Create$() {
    return ArrayList$ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList$ArrayList_init_$Init$_0(initialCapacity, $this) {
    ArrayList$static_init();
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList$ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList$ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList$ArrayList_init_$Init$_1(elements, $this) {
    ArrayList$static_init();
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList$ArrayList_init_$Create$_1(elements) {
    return ArrayList$ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList$increaseLength($this, amount) {
    var previous = $this.m();
    // Inline function 'kotlin.js.asDynamic' call
    $this.p_1.length = $this.m() + amount | 0;
    return previous;
  }
  function ArrayList$rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    AbstractList$Companion$instance.f3(index, $this.m());
    return index;
  }
  function ArrayList$insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    AbstractList$Companion$instance.n2(index, $this.m());
    return index;
  }
  function ArrayList(array) {
    ArrayList$Companion$getInstance();
    ArrayList$static_init();
    AbstractMutableList.call(this);
    this.p_1 = array;
    this.q_1 = false;
  }
  protoOf(ArrayList).m = function () {
    return this.p_1.length;
  };
  protoOf(ArrayList).k = function (index) {
    return this.p_1[ArrayList$rangeCheck(this, index)];
  };
  protoOf(ArrayList).g = function (element) {
    this.e2();
    // Inline function 'kotlin.js.asDynamic' call
    this.p_1.push(element);
    this.o2_1 = this.o2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).p2 = function (index, element) {
    this.e2();
    // Inline function 'kotlin.js.asDynamic' call
    this.p_1.splice(ArrayList$insertionRangeCheck(this, index), 0, element);
    this.o2_1 = this.o2_1 + 1 | 0;
  };
  protoOf(ArrayList).r = function (elements) {
    this.e2();
    if (elements.l())
      return false;
    var offset = ArrayList$increaseLength(this, elements.m());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = elements.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      this.p_1[offset + index_0 | 0] = item;
    }
    this.o2_1 = this.o2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).q2 = function (index) {
    this.e2();
    ArrayList$rangeCheck(this, index);
    this.o2_1 = this.o2_1 + 1 | 0;
    var tmp;
    if (index === get_lastIndex(this)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.p_1.pop();
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.p_1.splice(index, 1)[0];
    }
    return tmp;
  };
  protoOf(ArrayList).r2 = function (element) {
    return indexOf(this.p_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.p_1);
  };
  protoOf(ArrayList).g3 = function () {
    return [].slice.call(this.p_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.g3();
  };
  protoOf(ArrayList).e2 = function () {
    if (this.q_1)
      throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  function HashMap$HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.l3_1 = internalMap;
    return $this;
  }
  function HashMap$HashMap_init_$Init$_0($this) {
    HashMap$HashMap_init_$Init$(InternalHashMap$InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap$HashMap_init_$Create$() {
    return HashMap$HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  function HashMap$HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashMap$HashMap_init_$Init$(InternalHashMap$InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashMap$HashMap_init_$Init$_2(initialCapacity, $this) {
    HashMap$HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  protoOf(HashMap).l1 = function (key) {
    return this.l3_1.n3(key);
  };
  protoOf(HashMap).n1 = function () {
    var tmp0_elvis_lhs = this.m3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.l3_1);
      this.m3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).m1 = function (key) {
    return this.l3_1.m1(key);
  };
  protoOf(HashMap).y2 = function (key, value) {
    return this.l3_1.y2(key, value);
  };
  protoOf(HashMap).m = function () {
    return this.l3_1.m();
  };
  function HashMap() {
    this.m3_1 = null;
  }
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).h = function () {
    return this.p3_1.q3();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.p3_1 = backing;
  }
  protoOf(HashMapEntrySetBase).m = function () {
    return this.p3_1.m();
  };
  protoOf(HashMapEntrySetBase).l = function () {
    return this.p3_1.m() === 0;
  };
  protoOf(HashMapEntrySetBase).r3 = function (element) {
    return this.p3_1.t3(element);
  };
  protoOf(HashMapEntrySetBase).h1 = function (element) {
    if (!(!(element == null) && isInterface(element, Map$Entry)))
      return false;
    var tmp = ensureNotNull(element);
    return this.r3(isInterface(tmp, Map$Entry) ? tmp : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).s3 = function (element) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).g = function (element) {
    var tmp = ensureNotNull(element);
    return this.s3(isInterface(tmp, Map$Entry) ? tmp : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).r = function (elements) {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).i1 = function (elements) {
    return this.p3_1.u3(elements);
  };
  protoOf(HashMapEntrySetBase).e2 = function () {
    return this.p3_1.v3();
  };
  function HashSet$HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.w3_1 = map;
    return $this;
  }
  function HashSet$HashSet_init_$Init$_0($this) {
    HashSet$HashSet_init_$Init$(InternalHashMap$InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet$HashSet_init_$Create$() {
    return HashSet$HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet$HashSet_init_$Init$_1(elements, $this) {
    HashSet$HashSet_init_$Init$(InternalHashMap$InternalHashMap_init_$Create$_0(elements.m()), $this);
    var _iterator__ex2g4s = elements.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      $this.w3_1.y2(element, true);
    }
    return $this;
  }
  function HashSet$HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
    HashSet$HashSet_init_$Init$(InternalHashMap$InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet$HashSet_init_$Init$_3(initialCapacity, $this) {
    HashSet$HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet$HashSet_init_$Create$_0(initialCapacity) {
    return HashSet$HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).g = function (element) {
    return this.w3_1.y2(element, true) == null;
  };
  protoOf(HashSet).h1 = function (element) {
    return this.w3_1.n3(element);
  };
  protoOf(HashSet).l = function () {
    return this.w3_1.m() === 0;
  };
  protoOf(HashSet).h = function () {
    return this.w3_1.x3();
  };
  protoOf(HashSet).m = function () {
    return this.w3_1.m();
  };
  function HashSet() {
  }
  var InternalHashMap$Companion$instance;
  function InternalHashMap$Companion$computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast(capacity, 1), 3));
  }
  function InternalHashMap$Companion$computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function InternalHashMap$EntryRef$checkForComodification($this) {
    if (!($this.i4_1.f4_1 === $this.k4_1))
      throw ConcurrentModificationException$ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap$InternalHashMap_init_$Init$($this) {
    InternalHashMap$InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap$InternalHashMap_init_$Create$() {
    return InternalHashMap$InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap$InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(InternalHashMap$Companion$computeHashSize(InternalHashMap$Companion$instance, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap$InternalHashMap_init_$Create$_0(initialCapacity) {
    return InternalHashMap$InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap$InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    InternalHashMap$InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap$InternalHashMap_init_$Create$_1(initialCapacity, loadFactor) {
    return InternalHashMap$InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap$_get_capacity__buo70k($this) {
    return $this.y3_1.length;
  }
  function InternalHashMap$_get_hashSize__jh291t($this) {
    return $this.b4_1.length;
  }
  function InternalHashMap$registerModification($this) {
    $this.f4_1 = $this.f4_1 + 1 | 0;
  }
  function InternalHashMap$ensureExtraCapacity($this, n) {
    if (InternalHashMap$shouldCompact($this, n)) {
      InternalHashMap$compact($this, true);
    } else {
      InternalHashMap$ensureCapacity($this, $this.d4_1 + n | 0);
    }
  }
  function InternalHashMap$shouldCompact($this, extraCapacity) {
    var spareCapacity = InternalHashMap$_get_capacity__buo70k($this) - $this.d4_1 | 0;
    var gaps = $this.d4_1 - $this.m() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (InternalHashMap$_get_capacity__buo70k($this) / 4 | 0);
  }
  function InternalHashMap$ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException$RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > InternalHashMap$_get_capacity__buo70k($this)) {
      var newSize = AbstractList$Companion$instance.l4(InternalHashMap$_get_capacity__buo70k($this), minCapacity);
      $this.y3_1 = copyOfUninitializedElements($this.y3_1, newSize);
      var tmp0_safe_receiver = $this.z3_1;
      $this.z3_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.a4_1 = copyOf($this.a4_1, newSize);
      var newHashSize = InternalHashMap$Companion$computeHashSize(InternalHashMap$Companion$instance, newSize);
      if (newHashSize > InternalHashMap$_get_hashSize__jh291t($this)) {
        InternalHashMap$rehash($this, newHashSize);
      }
    }
  }
  function InternalHashMap$allocateValuesArray($this) {
    var curValuesArray = $this.z3_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(InternalHashMap$_get_capacity__buo70k($this));
    $this.z3_1 = newValuesArray;
    return newValuesArray;
  }
  function InternalHashMap$hash($this, key) {
    return key == null ? 0 : imul(hashCode_0(key), -1640531527) >>> $this.e4_1 | 0;
  }
  function InternalHashMap$compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.z3_1;
    while (i < $this.d4_1) {
      var hash = $this.a4_1[i];
      if (hash >= 0) {
        $this.y3_1[j] = $this.y3_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.a4_1[j] = hash;
          $this.b4_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.y3_1, j, $this.d4_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.d4_1);
    }
    $this.d4_1 = j;
  }
  function InternalHashMap$rehash($this, newHashSize) {
    InternalHashMap$registerModification($this);
    if ($this.d4_1 > $this.g4_1) {
      InternalHashMap$compact($this, false);
    }
    $this.b4_1 = new Int32Array(newHashSize);
    $this.e4_1 = InternalHashMap$Companion$computeShift(InternalHashMap$Companion$instance, newHashSize);
    var i = 0;
    while (i < $this.d4_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!InternalHashMap$putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException$IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function InternalHashMap$putRehash($this, i) {
    var hash = InternalHashMap$hash($this, $this.y3_1[i]);
    var probesLeft = $this.c4_1;
    while (true) {
      var index = $this.b4_1[hash];
      if (index === 0) {
        $this.b4_1[hash] = i + 1 | 0;
        $this.a4_1[i] = hash;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash;
      hash = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash = InternalHashMap$_get_hashSize__jh291t($this) - 1 | 0;
    }
  }
  function InternalHashMap$findKey($this, key) {
    var hash = InternalHashMap$hash($this, key);
    var probesLeft = $this.c4_1;
    while (true) {
      var index = $this.b4_1[hash];
      if (index === 0)
        return -1;
      if (equals($this.y3_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash;
      hash = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash = InternalHashMap$_get_hashSize__jh291t($this) - 1 | 0;
    }
  }
  function InternalHashMap$addKey($this, key) {
    $this.v3();
    retry: while (true) {
      var hash = InternalHashMap$hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.c4_1, 2), InternalHashMap$_get_hashSize__jh291t($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.b4_1[hash];
        if (index === 0) {
          if ($this.d4_1 >= InternalHashMap$_get_capacity__buo70k($this)) {
            InternalHashMap$ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.d4_1;
          $this.d4_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.y3_1[putIndex] = key;
          $this.a4_1[putIndex] = hash;
          $this.b4_1[hash] = putIndex + 1 | 0;
          $this.g4_1 = $this.g4_1 + 1 | 0;
          InternalHashMap$registerModification($this);
          if (probeDistance > $this.c4_1)
            $this.c4_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.y3_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          InternalHashMap$rehash($this, imul(InternalHashMap$_get_hashSize__jh291t($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash;
        hash = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash = InternalHashMap$_get_hashSize__jh291t($this) - 1 | 0;
      }
    }
  }
  function InternalHashMap$contentEquals($this, other) {
    return $this.g4_1 === other.m() && $this.u3(other.n1());
  }
  function InternalHashMap$Companion() {
    this.m4_1 = -1640531527;
    this.n4_1 = 8;
    this.o4_1 = 2;
    this.p4_1 = -1;
  }
  function InternalHashMap$Itr(map) {
    this.q4_1 = map;
    this.r4_1 = 0;
    this.s4_1 = -1;
    this.t4_1 = this.q4_1.f4_1;
    this.u4();
  }
  protoOf(InternalHashMap$Itr).u4 = function () {
    while (this.r4_1 < this.q4_1.d4_1 && this.q4_1.a4_1[this.r4_1] < 0) {
      this.r4_1 = this.r4_1 + 1 | 0;
    }
  };
  protoOf(InternalHashMap$Itr).i = function () {
    return this.r4_1 < this.q4_1.d4_1;
  };
  protoOf(InternalHashMap$Itr).v4 = function () {
    if (!(this.q4_1.f4_1 === this.t4_1))
      throw ConcurrentModificationException$ConcurrentModificationException_init_$Create$();
  };
  function InternalHashMap$KeysItr(map) {
    InternalHashMap$Itr.call(this, map);
  }
  protoOf(InternalHashMap$KeysItr).j = function () {
    this.v4();
    if (this.r4_1 >= this.q4_1.d4_1)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.r4_1;
    this.r4_1 = _unary__edvuaz + 1 | 0;
    this.s4_1 = _unary__edvuaz;
    var result = this.q4_1.y3_1[this.s4_1];
    this.u4();
    return result;
  };
  function InternalHashMap$EntriesItr(map) {
    InternalHashMap$Itr.call(this, map);
  }
  protoOf(InternalHashMap$EntriesItr).j = function () {
    this.v4();
    if (this.r4_1 >= this.q4_1.d4_1)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.r4_1;
    this.r4_1 = _unary__edvuaz + 1 | 0;
    this.s4_1 = _unary__edvuaz;
    var result = new InternalHashMap$EntryRef(this.q4_1, this.s4_1);
    this.u4();
    return result;
  };
  protoOf(InternalHashMap$EntriesItr).e5 = function () {
    if (this.r4_1 >= this.q4_1.d4_1)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.r4_1;
    this.r4_1 = _unary__edvuaz + 1 | 0;
    this.s4_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.q4_1.y3_1[this.s4_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.q4_1.z3_1)[this.s4_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    var result = tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.u4();
    return result;
  };
  protoOf(InternalHashMap$EntriesItr).f5 = function (sb) {
    if (this.r4_1 >= this.q4_1.d4_1)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.r4_1;
    this.r4_1 = _unary__edvuaz + 1 | 0;
    this.s4_1 = _unary__edvuaz;
    var key = this.q4_1.y3_1[this.s4_1];
    if (equals(key, this.q4_1))
      sb.i5('(this Map)');
    else
      sb.h5(key);
    sb.j5(Char$__init__impl__fq95zl(61));
    var value = ensureNotNull(this.q4_1.z3_1)[this.s4_1];
    if (equals(value, this.q4_1))
      sb.i5('(this Map)');
    else
      sb.h5(value);
    this.u4();
  };
  function InternalHashMap$EntryRef(map, index) {
    this.i4_1 = map;
    this.j4_1 = index;
    this.k4_1 = this.i4_1.f4_1;
  }
  protoOf(InternalHashMap$EntryRef).j1 = function () {
    InternalHashMap$EntryRef$checkForComodification(this);
    return this.i4_1.y3_1[this.j4_1];
  };
  protoOf(InternalHashMap$EntryRef).k1 = function () {
    InternalHashMap$EntryRef$checkForComodification(this);
    return ensureNotNull(this.i4_1.z3_1)[this.j4_1];
  };
  protoOf(InternalHashMap$EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) && isInterface(other, Map$Entry)) {
      tmp_0 = equals(other.j1(), this.j1());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.k1(), this.k1());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(InternalHashMap$EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.j1();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.k1();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(InternalHashMap$EntryRef).toString = function () {
    return toString_0(this.j1()) + '=' + toString_0(this.k1());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.y3_1 = keysArray;
    this.z3_1 = valuesArray;
    this.a4_1 = presenceArray;
    this.b4_1 = hashArray;
    this.c4_1 = maxProbeDistance;
    this.d4_1 = length;
    this.e4_1 = InternalHashMap$Companion$computeShift(InternalHashMap$Companion$instance, InternalHashMap$_get_hashSize__jh291t(this));
    this.f4_1 = 0;
    this.g4_1 = 0;
    this.h4_1 = false;
  }
  protoOf(InternalHashMap).m = function () {
    return this.g4_1;
  };
  protoOf(InternalHashMap).m1 = function (key) {
    var index = InternalHashMap$findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.z3_1)[index];
  };
  protoOf(InternalHashMap).n3 = function (key) {
    return InternalHashMap$findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).y2 = function (key, value) {
    var index = InternalHashMap$addKey(this, key);
    var valuesArray = InternalHashMap$allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) && isInterface(other, KtMap)) {
        tmp_0 = InternalHashMap$contentEquals(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.q3();
    while (it.i()) {
      result = result + it.e5() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder$StringBuilder_init_$Create$(2 + imul(this.g4_1, 3) | 0);
    sb.i5('{');
    var i = 0;
    var it = this.q3();
    while (it.i()) {
      if (i > 0) {
        sb.i5(', ');
      }
      it.f5(sb);
      i = i + 1 | 0;
    }
    sb.i5('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).v3 = function () {
    if (this.h4_1)
      throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).t3 = function (entry) {
    var index = InternalHashMap$findKey(this, entry.j1());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.z3_1)[index], entry.k1());
  };
  protoOf(InternalHashMap).k5 = function (entry) {
    return this.t3(isInterface(entry, Map$Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).x3 = function () {
    return new InternalHashMap$KeysItr(this);
  };
  protoOf(InternalHashMap).q3 = function () {
    return new InternalHashMap$EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashMap$LinkedHashMap_init_$Init$($this) {
    HashMap$HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap$LinkedHashMap_init_$Create$() {
    return LinkedHashMap$LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap$LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
    HashMap$HashMap_init_$Init$_2(initialCapacity, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap$LinkedHashMap_init_$Create$_0(initialCapacity) {
    return LinkedHashMap$LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap() {
  }
  function LinkedHashSet$LinkedHashSet_init_$Init$($this) {
    HashSet$HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet$LinkedHashSet_init_$Create$() {
    return LinkedHashSet$LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet$LinkedHashSet_init_$Init$_0(elements, $this) {
    HashSet$HashSet_init_$Init$_1(elements, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet$LinkedHashSet_init_$Create$_0(elements) {
    return LinkedHashSet$LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet$LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet$HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet$LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
    LinkedHashSet$LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet$LinkedHashSet_init_$Create$_1(initialCapacity) {
    return LinkedHashSet$LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  protoOf(LinkedHashSet).e2 = function () {
    return this.w3_1.v3();
  };
  function LinkedHashSet() {
  }
  function RandomAccess() {
  }
  function NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException$RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Init$_0(message, $this) {
    RuntimeException$RuntimeException_init_$Init$_0(message, $this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$_0(message) {
    var tmp = NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Init$_0(message, objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$_0);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function throwNoWhenBranchMatchedException(subject) {
    var tmp0_elvis_lhs = getKClassFromExpression(subject).m5();
    throw NoWhenBranchMatchedException$NoWhenBranchMatchedException_init_$Create$_0('No branch matched for subject: ' + toString_1(tmp0_elvis_lhs == null ? subject : tmp0_elvis_lhs));
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function roundToInt(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > 2147483647) {
      tmp = 2147483647;
    } else if (_this__u8e3s4 < -2147483648) {
      tmp = -2147483648;
    } else {
      tmp = numberToInt(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  function KClass() {
  }
  function KClassImpl() {
  }
  protoOf(KClassImpl).equals = function (other) {
    var tmp;
    if (other instanceof NothingKClassImpl) {
      tmp = false;
    } else {
      if (other instanceof KClassImpl) {
        tmp = (equals(this.n5(), other.n5()) && this.m5() == other.m5());
      } else {
        tmp = false;
      }
    }
    return tmp;
  };
  protoOf(KClassImpl).hashCode = function () {
    var tmp0_safe_receiver = this.m5();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(KClassImpl).toString = function () {
    return 'class ' + this.m5();
  };
  var NothingKClassImpl$instance;
  function NothingKClassImpl$getInstance() {
    if (NothingKClassImpl$instance == null)
      new NothingKClassImpl();
    return NothingKClassImpl$instance;
  }
  function NothingKClassImpl() {
    NothingKClassImpl$instance = this;
    KClassImpl.call(this);
    this.o5_1 = 'Nothing';
  }
  protoOf(NothingKClassImpl).m5 = function () {
    return this.o5_1;
  };
  protoOf(NothingKClassImpl).n5 = function () {
    throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$_0("There's no native JS class for Nothing type");
  };
  protoOf(NothingKClassImpl).equals = function (other) {
    return other === this;
  };
  protoOf(NothingKClassImpl).hashCode = function () {
    return 0;
  };
  function PrimitiveKClassImpl(jClass, simpleName, isInstanceFunction) {
    KClassImpl.call(this);
    this.p5_1 = jClass;
    this.q5_1 = simpleName;
    this.r5_1 = isInstanceFunction;
  }
  protoOf(PrimitiveKClassImpl).n5 = function () {
    return this.p5_1;
  };
  protoOf(PrimitiveKClassImpl).m5 = function () {
    return this.q5_1;
  };
  function SimpleKClassImpl(jClass) {
    KClassImpl.call(this);
    this.s5_1 = jClass;
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = this.s5_1.$metadata$;
    // Inline function 'kotlin.js.unsafeCast' call
    this.t5_1 = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.simpleName;
  }
  protoOf(SimpleKClassImpl).n5 = function () {
    return this.s5_1;
  };
  protoOf(SimpleKClassImpl).m5 = function () {
    return this.t5_1;
  };
  function get_functionClasses() {
    _init_properties_primitives_kt__3fums4();
    return functionClasses;
  }
  var functionClasses;
  var PrimitiveClasses$instance;
  function PrimitiveClasses$getInstance() {
    if (PrimitiveClasses$instance == null)
      new PrimitiveClasses();
    return PrimitiveClasses$instance;
  }
  function PrimitiveClasses$PrimitiveClasses$anyClass$lambda(it) {
    return !(it == null);
  }
  function PrimitiveClasses$PrimitiveClasses$numberClass$lambda(it) {
    return isNumber(it);
  }
  function PrimitiveClasses$PrimitiveClasses$booleanClass$lambda(it) {
    return !(it == null) && typeof it === 'boolean';
  }
  function PrimitiveClasses$PrimitiveClasses$byteClass$lambda(it) {
    return !(it == null) && typeof it === 'number';
  }
  function PrimitiveClasses$PrimitiveClasses$shortClass$lambda(it) {
    return !(it == null) && typeof it === 'number';
  }
  function PrimitiveClasses$PrimitiveClasses$intClass$lambda(it) {
    return !(it == null) && typeof it === 'number';
  }
  function PrimitiveClasses$PrimitiveClasses$longClass$lambda(it) {
    return it instanceof Long;
  }
  function PrimitiveClasses$PrimitiveClasses$floatClass$lambda(it) {
    return !(it == null) && typeof it === 'number';
  }
  function PrimitiveClasses$PrimitiveClasses$doubleClass$lambda(it) {
    return !(it == null) && typeof it === 'number';
  }
  function PrimitiveClasses$PrimitiveClasses$arrayClass$lambda(it) {
    return !(it == null) && isArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$stringClass$lambda(it) {
    return !(it == null) && typeof it === 'string';
  }
  function PrimitiveClasses$PrimitiveClasses$throwableClass$lambda(it) {
    return it instanceof Error;
  }
  function PrimitiveClasses$PrimitiveClasses$booleanArrayClass$lambda(it) {
    return !(it == null) && isBooleanArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$charArrayClass$lambda(it) {
    return !(it == null) && isCharArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$byteArrayClass$lambda(it) {
    return !(it == null) && isByteArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$shortArrayClass$lambda(it) {
    return !(it == null) && isShortArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$intArrayClass$lambda(it) {
    return !(it == null) && isIntArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$bigintClass$lambda(it) {
    return typeof it === 'bigint';
  }
  function PrimitiveClasses$PrimitiveClasses$longArrayClass$lambda(it) {
    return !(it == null) && isLongArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$floatArrayClass$lambda(it) {
    return !(it == null) && isFloatArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$doubleArrayClass$lambda(it) {
    return !(it == null) && isDoubleArray(it);
  }
  function PrimitiveClasses$PrimitiveClasses$functionClass$lambda($arity) {
    return function (it) {
      var tmp;
      if (typeof it === 'function') {
        // Inline function 'kotlin.js.asDynamic' call
        tmp = it.length === $arity;
      } else {
        tmp = false;
      }
      return tmp;
    };
  }
  function PrimitiveClasses() {
    PrimitiveClasses$instance = this;
    var tmp = Object;
    this.anyClass = new PrimitiveKClassImpl(tmp, 'Any', PrimitiveClasses$PrimitiveClasses$anyClass$lambda);
    var tmp_0 = Number;
    this.numberClass = new PrimitiveKClassImpl(tmp_0, 'Number', PrimitiveClasses$PrimitiveClasses$numberClass$lambda);
    this.nothingClass = NothingKClassImpl$getInstance();
    var tmp_1 = Boolean;
    this.booleanClass = new PrimitiveKClassImpl(tmp_1, 'Boolean', PrimitiveClasses$PrimitiveClasses$booleanClass$lambda);
    var tmp_2 = Number;
    this.byteClass = new PrimitiveKClassImpl(tmp_2, 'Byte', PrimitiveClasses$PrimitiveClasses$byteClass$lambda);
    var tmp_3 = Number;
    this.shortClass = new PrimitiveKClassImpl(tmp_3, 'Short', PrimitiveClasses$PrimitiveClasses$shortClass$lambda);
    var tmp_4 = Number;
    this.intClass = new PrimitiveKClassImpl(tmp_4, 'Int', PrimitiveClasses$PrimitiveClasses$intClass$lambda);
    var tmp_5 = Long;
    this.longClass = new PrimitiveKClassImpl(tmp_5, 'Long', PrimitiveClasses$PrimitiveClasses$longClass$lambda);
    var tmp_6 = Number;
    this.floatClass = new PrimitiveKClassImpl(tmp_6, 'Float', PrimitiveClasses$PrimitiveClasses$floatClass$lambda);
    var tmp_7 = Number;
    this.doubleClass = new PrimitiveKClassImpl(tmp_7, 'Double', PrimitiveClasses$PrimitiveClasses$doubleClass$lambda);
    var tmp_8 = Array;
    this.arrayClass = new PrimitiveKClassImpl(tmp_8, 'Array', PrimitiveClasses$PrimitiveClasses$arrayClass$lambda);
    var tmp_9 = String;
    this.stringClass = new PrimitiveKClassImpl(tmp_9, 'String', PrimitiveClasses$PrimitiveClasses$stringClass$lambda);
    var tmp_10 = Error;
    this.throwableClass = new PrimitiveKClassImpl(tmp_10, 'Throwable', PrimitiveClasses$PrimitiveClasses$throwableClass$lambda);
    var tmp_11 = Array;
    this.booleanArrayClass = new PrimitiveKClassImpl(tmp_11, 'BooleanArray', PrimitiveClasses$PrimitiveClasses$booleanArrayClass$lambda);
    var tmp_12 = Uint16Array;
    this.charArrayClass = new PrimitiveKClassImpl(tmp_12, 'CharArray', PrimitiveClasses$PrimitiveClasses$charArrayClass$lambda);
    var tmp_13 = Int8Array;
    this.byteArrayClass = new PrimitiveKClassImpl(tmp_13, 'ByteArray', PrimitiveClasses$PrimitiveClasses$byteArrayClass$lambda);
    var tmp_14 = Int16Array;
    this.shortArrayClass = new PrimitiveKClassImpl(tmp_14, 'ShortArray', PrimitiveClasses$PrimitiveClasses$shortArrayClass$lambda);
    var tmp_15 = Int32Array;
    this.intArrayClass = new PrimitiveKClassImpl(tmp_15, 'IntArray', PrimitiveClasses$PrimitiveClasses$intArrayClass$lambda);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_16 = typeof BigInt === 'undefined' ? VOID : BigInt;
    this.bigIntClass = new PrimitiveKClassImpl(tmp_16, 'BigInt', PrimitiveClasses$PrimitiveClasses$bigintClass$lambda);
    var tmp_17 = Array;
    this.longArrayClass = new PrimitiveKClassImpl(tmp_17, 'LongArray', PrimitiveClasses$PrimitiveClasses$longArrayClass$lambda);
    var tmp_18 = Float32Array;
    this.floatArrayClass = new PrimitiveKClassImpl(tmp_18, 'FloatArray', PrimitiveClasses$PrimitiveClasses$floatArrayClass$lambda);
    var tmp_19 = Float64Array;
    this.doubleArrayClass = new PrimitiveKClassImpl(tmp_19, 'DoubleArray', PrimitiveClasses$PrimitiveClasses$doubleArrayClass$lambda);
  }
  protoOf(PrimitiveClasses).u5 = function () {
    return this.anyClass;
  };
  protoOf(PrimitiveClasses).v5 = function () {
    return this.numberClass;
  };
  protoOf(PrimitiveClasses).w5 = function () {
    return this.nothingClass;
  };
  protoOf(PrimitiveClasses).x5 = function () {
    return this.booleanClass;
  };
  protoOf(PrimitiveClasses).y5 = function () {
    return this.byteClass;
  };
  protoOf(PrimitiveClasses).z5 = function () {
    return this.shortClass;
  };
  protoOf(PrimitiveClasses).a6 = function () {
    return this.intClass;
  };
  protoOf(PrimitiveClasses).b6 = function () {
    return this.longClass;
  };
  protoOf(PrimitiveClasses).c6 = function () {
    return this.floatClass;
  };
  protoOf(PrimitiveClasses).d6 = function () {
    return this.doubleClass;
  };
  protoOf(PrimitiveClasses).e6 = function () {
    return this.arrayClass;
  };
  protoOf(PrimitiveClasses).f6 = function () {
    return this.stringClass;
  };
  protoOf(PrimitiveClasses).g6 = function () {
    return this.throwableClass;
  };
  protoOf(PrimitiveClasses).h6 = function () {
    return this.booleanArrayClass;
  };
  protoOf(PrimitiveClasses).i6 = function () {
    return this.charArrayClass;
  };
  protoOf(PrimitiveClasses).j6 = function () {
    return this.byteArrayClass;
  };
  protoOf(PrimitiveClasses).k6 = function () {
    return this.shortArrayClass;
  };
  protoOf(PrimitiveClasses).l6 = function () {
    return this.intArrayClass;
  };
  protoOf(PrimitiveClasses).m6 = function () {
    return this.bigIntClass;
  };
  protoOf(PrimitiveClasses).n6 = function () {
    return this.longArrayClass;
  };
  protoOf(PrimitiveClasses).o6 = function () {
    return this.floatArrayClass;
  };
  protoOf(PrimitiveClasses).p6 = function () {
    return this.doubleArrayClass;
  };
  protoOf(PrimitiveClasses).functionClass = function (arity) {
    var tmp0_elvis_lhs = get_functionClasses()[arity];
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.run' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = Function;
      var tmp_1 = 'Function' + arity;
      var result = new PrimitiveKClassImpl(tmp_0, tmp_1, PrimitiveClasses$PrimitiveClasses$functionClass$lambda(arity));
      // Inline function 'kotlin.js.asDynamic' call
      get_functionClasses()[arity] = result;
      tmp = result;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  var properties_initialized_primitives_kt_jle18u;
  function _init_properties_primitives_kt__3fums4() {
    var state = properties_initialized_primitives_kt_jle18u;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_primitives_kt_jle18u = 0;
    try {
      // Inline function 'kotlin.arrayOfNulls' call
      functionClasses = Array(0);
    } catch ($p) {
      var reason = $p;
      properties_initialized_primitives_kt_jle18u = 2;
      staticInitializationFailure(reason);
    }
  }
  function getKClass(jClass) {
    if (jClass === String) {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      return PrimitiveClasses$getInstance().stringClass;
    }
    // Inline function 'kotlin.js.asDynamic' call
    var metadata = jClass.$metadata$;
    var tmp;
    if (metadata != null) {
      var tmp_0;
      if (metadata.$kClass$ == null) {
        var kClass = new SimpleKClassImpl(jClass);
        metadata.$kClass$ = kClass;
        tmp_0 = kClass;
      } else {
        tmp_0 = metadata.$kClass$;
      }
      tmp = tmp_0;
    } else {
      tmp = new SimpleKClassImpl(jClass);
    }
    return tmp;
  }
  function getKClassFromExpression(e) {
    switch (typeof e) {
      case 'string':
        var tmp = PrimitiveClasses$getInstance().stringClass;
        break;
      case 'number':
        var tmp_0;
        // Inline function 'kotlin.js.jsBitwiseOr' call

        // Inline function 'kotlin.js.asDynamic' call

        if ((e | 0) === e) {
          tmp_0 = PrimitiveClasses$getInstance().intClass;
        } else {
          tmp_0 = PrimitiveClasses$getInstance().doubleClass;
        }

        tmp = tmp_0;
        break;
      case 'bigint':
        tmp = false && BigInt.asIntN(64, e) === e ? PrimitiveClasses$getInstance().longClass : PrimitiveClasses$getInstance().bigIntClass;
        break;
      case 'boolean':
        tmp = PrimitiveClasses$getInstance().booleanClass;
        break;
      case 'function':
        // Inline function 'kotlin.js.asDynamic' call

        tmp = PrimitiveClasses$getInstance().functionClass(e.length);
        break;
      default:
        var tmp_1;
        if (isBooleanArray(e)) {
          tmp_1 = PrimitiveClasses$getInstance().booleanArrayClass;
        } else {
          if (isCharArray(e)) {
            tmp_1 = PrimitiveClasses$getInstance().charArrayClass;
          } else {
            if (isByteArray(e)) {
              tmp_1 = PrimitiveClasses$getInstance().byteArrayClass;
            } else {
              if (isShortArray(e)) {
                tmp_1 = PrimitiveClasses$getInstance().shortArrayClass;
              } else {
                if (isIntArray(e)) {
                  tmp_1 = PrimitiveClasses$getInstance().intArrayClass;
                } else {
                  if (isLongArray(e)) {
                    tmp_1 = PrimitiveClasses$getInstance().n6();
                  } else {
                    if (isFloatArray(e)) {
                      tmp_1 = PrimitiveClasses$getInstance().floatArrayClass;
                    } else {
                      if (isDoubleArray(e)) {
                        tmp_1 = PrimitiveClasses$getInstance().doubleArrayClass;
                      } else {
                        if (isInterface(e, KClass)) {
                          tmp_1 = getKClass(KClass);
                        } else {
                          if (isArray(e)) {
                            tmp_1 = PrimitiveClasses$getInstance().arrayClass;
                          } else {
                            var constructor = Object.getPrototypeOf(e).constructor;
                            var tmp_2;
                            if (constructor === Object) {
                              tmp_2 = PrimitiveClasses$getInstance().anyClass;
                            } else if (constructor === Error) {
                              tmp_2 = PrimitiveClasses$getInstance().throwableClass;
                            } else {
                              var jsClass = constructor;
                              tmp_2 = getKClass(jsClass);
                            }
                            tmp_1 = tmp_2;
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }

        tmp = tmp_1;
        break;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return tmp;
  }
  function StringBuilder$StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder$StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder$StringBuilder_init_$Create$(capacity) {
    return StringBuilder$StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder$StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder$StringBuilder_init_$Create$_0() {
    return StringBuilder$StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.g5_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.g5_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.g5_1;
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).c = function (startIndex, endIndex) {
    return substring_0(this.g5_1, startIndex, endIndex);
  };
  protoOf(StringBuilder).j5 = function (value) {
    this.g5_1 = this.g5_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).f = function (value) {
    this.g5_1 = this.g5_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).q6 = function (value, startIndex, endIndex) {
    return this.r6(value == null ? 'null' : value, startIndex, endIndex);
  };
  protoOf(StringBuilder).h5 = function (value) {
    this.g5_1 = this.g5_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).i5 = function (value) {
    this.g5_1 = this.g5_1 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.g5_1;
  };
  protoOf(StringBuilder).r6 = function (value, startIndex, endIndex) {
    var stringCsq = toString_1(value);
    AbstractList$Companion$instance.s6(startIndex, endIndex, stringCsq.length);
    this.g5_1 = this.g5_1 + substring_0(stringCsq, startIndex, endIndex);
    return this;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
  }
  function toString_2(_this__u8e3s4, radix) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.toString(checkRadix(radix));
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function toInt(_this__u8e3s4) {
    var tmp0_elvis_lhs = toIntOrNull(_this__u8e3s4);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      numberFormatError(_this__u8e3s4);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function digitOf(char, radix) {
    var tmp;
    if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(48)) >= 0 && Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(57)) <= 0) {
      tmp = Char$minus_impl_uffpsb(char, Char$__init__impl__fq95zl(48));
    } else if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(65)) >= 0 && Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(90)) <= 0) {
      tmp = Char$minus_impl_uffpsb(char, Char$__init__impl__fq95zl(65)) + 10 | 0;
    } else if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(97)) >= 0 && Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(122)) <= 0) {
      tmp = Char$minus_impl_uffpsb(char, Char$__init__impl__fq95zl(97)) + 10 | 0;
    } else if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(128)) < 0) {
      tmp = -1;
    } else if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(65313)) >= 0 && Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(65338)) <= 0) {
      tmp = Char$minus_impl_uffpsb(char, Char$__init__impl__fq95zl(65313)) + 10 | 0;
    } else if (Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(65345)) >= 0 && Char$compareTo_impl_dm7mnv(char, Char$__init__impl__fq95zl(65370)) <= 0) {
      tmp = Char$minus_impl_uffpsb(char, Char$__init__impl__fq95zl(65345)) + 10 | 0;
    } else {
      // Inline function 'kotlin.code' call
      var tmp$ret$0 = Char$toInt_impl_972ymf(char);
      tmp = digitToIntImpl(tmp$ret$0);
    }
    // Inline function 'kotlin.let' call
    var it = tmp;
    return it >= radix ? -1 : it;
  }
  var Regex$Companion$instance;
  function Regex$Companion$getInstance() {
    Regex$static_init();
    return Regex$Companion$instance;
  }
  var Regex$static_init_state;
  function Regex$static_init() {
    var state = Regex$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(Regex);
    }
    Regex$static_init_state = 0;
    try {
      if (Regex$Companion$instance == null)
        new Regex$Companion();
    } catch ($p) {
      var reason = $p;
      Regex$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function Regex$Regex_init_$Init$(pattern, option, $this) {
    Regex$static_init();
    Regex.call($this, pattern, setOf(option));
    return $this;
  }
  function Regex$Regex_init_$Create$(pattern, option) {
    return Regex$Regex_init_$Init$(pattern, option, objectCreate(protoOf(Regex)));
  }
  function Regex$Regex_init_$Init$_0(pattern, $this) {
    Regex$static_init();
    Regex.call($this, pattern, emptySet());
    return $this;
  }
  function Regex$Regex_init_$Create$_0(pattern) {
    return Regex$Regex_init_$Init$_0(pattern, objectCreate(protoOf(Regex)));
  }
  function Regex$Companion() {
    Regex$Companion$instance = this;
    this.t6_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
    this.u6_1 = new RegExp('[\\\\$]', 'g');
    this.v6_1 = new RegExp('\\$', 'g');
  }
  function Regex$Regex$findAll$lambda(this$0, $input, $startIndex) {
    return function () {
      return this$0.b7($input, $startIndex);
    };
  }
  function Regex$Regex$findAll$lambda_0(match) {
    return match.j();
  }
  function Regex$Regex$replace$lambda($replacement) {
    return function (it) {
      return substituteGroupRefs(it, $replacement);
    };
  }
  function Regex(pattern, options) {
    Regex$Companion$getInstance();
    Regex$static_init();
    this.w6_1 = pattern;
    this.x6_1 = toSet(options);
    this.y6_1 = new RegExp(pattern, toFlags(options, 'gu'));
    this.z6_1 = null;
    this.a7_1 = null;
  }
  protoOf(Regex).b7 = function (input, startIndex) {
    if (startIndex < 0 || startIndex > charSequenceLength(input)) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
    }
    return findNext(this.y6_1, toString_1(input), startIndex, this.y6_1);
  };
  protoOf(Regex).c7 = function (input, startIndex, $super) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    return $super === VOID ? this.b7(input, startIndex) : $super.b7.call(this, input, startIndex);
  };
  protoOf(Regex).d7 = function (input, startIndex) {
    if (startIndex < 0 || startIndex > charSequenceLength(input)) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('Start index out of bounds: ' + startIndex + ', input length: ' + charSequenceLength(input));
    }
    var tmp = Regex$Regex$findAll$lambda(this, input, startIndex);
    return generateSequence(tmp, Regex$Regex$findAll$lambda_0);
  };
  protoOf(Regex).e7 = function (input, startIndex, $super) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    return $super === VOID ? this.d7(input, startIndex) : $super.d7.call(this, input, startIndex);
  };
  protoOf(Regex).f7 = function (input, replacement) {
    if (!contains(replacement, Char$__init__impl__fq95zl(92)) && !contains(replacement, Char$__init__impl__fq95zl(36))) {
      var tmp0 = toString_1(input);
      // Inline function 'kotlin.text.nativeReplace' call
      var pattern = this.y6_1;
      // Inline function 'kotlin.js.asDynamic' call
      return tmp0.replace(pattern, replacement);
    }
    return this.g7(input, Regex$Regex$replace$lambda(replacement));
  };
  protoOf(Regex).g7 = function (input, transform) {
    var match = this.c7(input);
    if (match == null)
      return toString_1(input);
    var lastStart = 0;
    var length = charSequenceLength(input);
    var sb = StringBuilder$StringBuilder_init_$Create$(length);
    do {
      var foundMatch = ensureNotNull(match);
      sb.q6(input, lastStart, foundMatch.h7().l7());
      sb.f(transform(foundMatch));
      lastStart = foundMatch.h7().m7() + 1 | 0;
      match = foundMatch.j();
    }
     while (lastStart < length && !(match == null));
    if (lastStart < length) {
      sb.q6(input, lastStart, length);
    }
    return sb.toString();
  };
  protoOf(Regex).n7 = function (input, limit) {
    requireNonNegativeLimit(limit);
    // Inline function 'kotlin.let' call
    var it = this.e7(input);
    var matches = limit === 0 ? it : take_0(it, limit - 1 | 0);
    // Inline function 'kotlin.collections.mutableListOf' call
    var result = ArrayList$ArrayList_init_$Create$();
    var lastStart = 0;
    var _iterator__ex2g4s = matches.h();
    while (_iterator__ex2g4s.i()) {
      var match = _iterator__ex2g4s.j();
      result.g(toString_1(charSequenceSubSequence(input, lastStart, match.h7().l7())));
      lastStart = match.h7().m7() + 1 | 0;
    }
    result.g(toString_1(charSequenceSubSequence(input, lastStart, charSequenceLength(input))));
    return result;
  };
  protoOf(Regex).toString = function () {
    return this.y6_1.toString();
  };
  var RegexOption$static_init_state;
  function RegexOption$static_init() {
    var state = RegexOption$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(RegexOption);
    }
    RegexOption$static_init_state = 0;
    try {
      RegexOption$IGNORE_CASE$instance = new RegexOption('IGNORE_CASE', 0, 'i');
      RegexOption$MULTILINE$instance = new RegexOption('MULTILINE', 1, 'm');
    } catch ($p) {
      var reason = $p;
      RegexOption$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var RegexOption$IGNORE_CASE$instance;
  var RegexOption$MULTILINE$instance;
  function RegexOption$IGNORE_CASE$getInstance() {
    RegexOption$static_init();
    return RegexOption$IGNORE_CASE$instance;
  }
  function RegexOption(name, ordinal, value) {
    Enum.call(this, name, ordinal);
    this.q7_1 = value;
  }
  function toFlags(_this__u8e3s4, prepend) {
    return joinToString_0(_this__u8e3s4, '', prepend, VOID, VOID, VOID, toFlags$lambda);
  }
  function findNext(_this__u8e3s4, input, from, nextPattern) {
    _this__u8e3s4.lastIndex = from;
    var match = _this__u8e3s4.exec(input);
    if (match == null)
      return null;
    var range = numberRangeToNumber(match.index, _this__u8e3s4.lastIndex - 1 | 0);
    return new findNext$1(range, match, nextPattern, input);
  }
  function substituteGroupRefs(match, replacement) {
    var index = 0;
    var result = StringBuilder$StringBuilder_init_$Create$_0();
    while (index < replacement.length) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var char = charCodeAt(replacement, _unary__edvuaz);
      if (char === Char$__init__impl__fq95zl(92)) {
        if (index === replacement.length)
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('The Char to be escaped is missing');
        var _unary__edvuaz_0 = index;
        index = _unary__edvuaz_0 + 1 | 0;
        result.j5(charCodeAt(replacement, _unary__edvuaz_0));
      } else if (char === Char$__init__impl__fq95zl(36)) {
        if (index === replacement.length)
          throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Capturing group index is missing');
        if (charCodeAt(replacement, index) === Char$__init__impl__fq95zl(123)) {
          index = index + 1 | 0;
          var endIndex = readGroupName(replacement, index);
          if (index === endIndex)
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Named capturing group reference should have a non-empty name');
          if (endIndex === replacement.length || !(charCodeAt(replacement, endIndex) === Char$__init__impl__fq95zl(125)))
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0("Named capturing group reference is missing trailing '}'");
          var groupName = substring_0(replacement, index, endIndex);
          var tmp0_safe_receiver = get(match.r7(), groupName);
          var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.s7_1;
          result.i5(tmp1_elvis_lhs == null ? '' : tmp1_elvis_lhs);
          index = endIndex + 1 | 0;
        } else {
          var containsArg = charCodeAt(replacement, index);
          if (!(Char$__init__impl__fq95zl(48) <= containsArg ? containsArg <= Char$__init__impl__fq95zl(57) : false))
            throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Invalid capturing group reference');
          var groups = match.r7();
          var endIndex_0 = readGroupIndex(replacement, index, groups.m());
          var groupIndex = toInt(substring_0(replacement, index, endIndex_0));
          if (groupIndex >= groups.m())
            throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('Group with index ' + groupIndex + ' does not exist');
          var tmp2_safe_receiver = groups.k(groupIndex);
          var tmp3_elvis_lhs = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.s7_1;
          result.i5(tmp3_elvis_lhs == null ? '' : tmp3_elvis_lhs);
          index = endIndex_0;
        }
      } else {
        result.j5(char);
      }
    }
    return result.toString();
  }
  function MatchGroup(value) {
    this.s7_1 = value;
  }
  protoOf(MatchGroup).toString = function () {
    return 'MatchGroup(' + 'value=' + this.s7_1 + ')';
  };
  protoOf(MatchGroup).hashCode = function () {
    return getStringHashCode(this.s7_1);
  };
  protoOf(MatchGroup).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof MatchGroup))
      return false;
    if (!(this.s7_1 === other.s7_1))
      return false;
    return true;
  };
  function readGroupName(_this__u8e3s4, startIndex) {
    var index = startIndex;
    while (index < _this__u8e3s4.length && !(charCodeAt(_this__u8e3s4, index) === Char$__init__impl__fq95zl(125))) {
      index = index + 1 | 0;
    }
    return index;
  }
  function get(_this__u8e3s4, name) {
    var tmp0_elvis_lhs = isInterface(_this__u8e3s4, MatchNamedGroupCollection) ? _this__u8e3s4 : null;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw UnsupportedOperationException$UnsupportedOperationException_init_$Create$_0('Retrieving groups by name is not supported on this platform.');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var namedGroups = tmp;
    return namedGroups.t7(name);
  }
  function readGroupIndex(_this__u8e3s4, startIndex, groupCount) {
    var index = startIndex + 1 | 0;
    var groupIndex = Char$minus_impl_uffpsb(charCodeAt(_this__u8e3s4, startIndex), Char$__init__impl__fq95zl(48));
    $l$loop_0: while (true) {
      var tmp;
      if (index < _this__u8e3s4.length) {
        var containsArg = charCodeAt(_this__u8e3s4, index);
        tmp = Char$__init__impl__fq95zl(48) <= containsArg ? containsArg <= Char$__init__impl__fq95zl(57) : false;
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop_0;
      }
      var newGroupIndex = imul(groupIndex, 10) + Char$minus_impl_uffpsb(charCodeAt(_this__u8e3s4, index), Char$__init__impl__fq95zl(48)) | 0;
      if (0 <= newGroupIndex ? newGroupIndex < groupCount : false) {
        groupIndex = newGroupIndex;
        index = index + 1 | 0;
      } else {
        break $l$loop_0;
      }
    }
    return index;
  }
  function toFlags$lambda(it) {
    return it.q7_1;
  }
  function _no_name_provided_$findNext$o$groups$o$iterator$lambda_q51ilm(this$0) {
    return function (it) {
      return this$0.k(it);
    };
  }
  function _no_name_provided_$hasOwnPrototypeProperty_q39zv4($this, o, name) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Object.prototype.hasOwnProperty.call(o, name);
  }
  function _no_name_provided_$advanceToNextCharacter_i4nswc($this, index) {
    if (index < get_lastIndex_0($this.c8_1)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var code1 = $this.c8_1.charCodeAt(index);
      if (55296 <= code1 ? code1 <= 56319 : false) {
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        var code2 = $this.c8_1.charCodeAt(index + 1 | 0);
        if (56320 <= code2 ? code2 <= 57343 : false) {
          return index + 2 | 0;
        }
      }
    }
    return index + 1 | 0;
  }
  function findNext$1$groups$1($match, this$0) {
    this.u7_1 = $match;
    this.v7_1 = this$0;
    AbstractCollection.call(this);
  }
  protoOf(findNext$1$groups$1).m = function () {
    return this.u7_1.length;
  };
  protoOf(findNext$1$groups$1).h = function () {
    var tmp = asSequence(get_indices(this));
    return map(tmp, _no_name_provided_$findNext$o$groups$o$iterator$lambda_q51ilm(this)).h();
  };
  protoOf(findNext$1$groups$1).k = function (index) {
    // Inline function 'kotlin.js.get' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_safe_receiver = this.u7_1[index];
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = new MatchGroup(tmp0_safe_receiver);
    }
    return tmp;
  };
  protoOf(findNext$1$groups$1).t7 = function (name) {
    // Inline function 'kotlin.js.asDynamic' call
    var tmp0_elvis_lhs = this.u7_1.groups;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Capturing group with name {' + name + '} does not exist. No named capturing group was defined in Regex');
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var groups = tmp;
    if (!_no_name_provided_$hasOwnPrototypeProperty_q39zv4(this.v7_1, groups, name))
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Capturing group with name {' + name + '} does not exist');
    var value = groups[name];
    var tmp_0;
    if (value == undefined) {
      tmp_0 = null;
    } else {
      var tmp_1 = ensureNotNull(value);
      tmp_0 = new MatchGroup(typeof tmp_1 === 'string' ? tmp_1 : THROW_CCE());
    }
    return tmp_0;
  };
  function findNext$1($range, $match, $nextPattern, $input) {
    this.z7_1 = $range;
    this.a8_1 = $match;
    this.b8_1 = $nextPattern;
    this.c8_1 = $input;
    this.w7_1 = $range;
    this.x7_1 = new findNext$1$groups$1($match, this);
    this.y7_1 = null;
  }
  protoOf(findNext$1).h7 = function () {
    return this.w7_1;
  };
  protoOf(findNext$1).r7 = function () {
    return this.x7_1;
  };
  protoOf(findNext$1).j = function () {
    return findNext(this.b8_1, this.c8_1, this.z7_1.l() ? _no_name_provided_$advanceToNextCharacter_i4nswc(this, this.z7_1.l7()) : this.z7_1.m7() + 1 | 0, this.b8_1);
  };
  var STRING_CASE_INSENSITIVE_ORDER;
  function substring(_this__u8e3s4, startIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex);
  }
  function substring_0(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex, endIndex);
  }
  function compareTo_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    _init_properties_stringJs_kt__bg7zye();
    if (ignoreCase) {
      var n1 = _this__u8e3s4.length;
      var n2 = other.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var min = Math.min(n1, n2);
      if (min === 0)
        return n1 - n2 | 0;
      var inductionVariable = 0;
      if (inductionVariable < min)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var thisChar = charCodeAt(_this__u8e3s4, index);
          var otherChar = charCodeAt(other, index);
          if (!(thisChar === otherChar)) {
            thisChar = uppercaseChar(thisChar);
            otherChar = uppercaseChar(otherChar);
            if (!(thisChar === otherChar)) {
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_0 = thisChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$2 = toString(this_0).toLowerCase();
              thisChar = charCodeAt(tmp$ret$2, 0);
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_1 = otherChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$6 = toString(this_1).toLowerCase();
              otherChar = charCodeAt(tmp$ret$6, 0);
              if (!(thisChar === otherChar)) {
                return Char$compareTo_impl_dm7mnv(thisChar, otherChar);
              }
            }
          }
        }
         while (inductionVariable < min);
      return n1 - n2 | 0;
    } else {
      return compareTo(_this__u8e3s4, other);
    }
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.d8_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).e8 = function (a, b) {
    return this.d8_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.e8(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).y1 = function () {
    return this.d8_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, Comparator)) {
      var tmp_0;
      if (!(other == null) && isInterface(other, FunctionAdapter)) {
        tmp_0 = equals(this.y1(), other.y1());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode_0(this.y1());
  };
  function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
    _init_properties_stringJs_kt__bg7zye();
    return compareTo_0(a, b, true);
  }
  var properties_initialized_stringJs_kt_nta8o4;
  function _init_properties_stringJs_kt__bg7zye() {
    var state = properties_initialized_stringJs_kt_nta8o4;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_stringJs_kt_nta8o4 = 0;
    try {
      var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
      STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
    } catch ($p) {
      var reason = $p;
      properties_initialized_stringJs_kt_nta8o4 = 2;
      staticInitializationFailure(reason);
    }
  }
  function AbstractCollection$AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).h1 = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.h();
      while (_iterator__ex2g4s.i()) {
        var element_0 = _iterator__ex2g4s.j();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).i1 = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (!this.h1(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).l = function () {
    return this.m() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  var AbstractList$Companion$instance;
  function AbstractList$Companion() {
    this.m2_1 = 2147483639;
  }
  protoOf(AbstractList$Companion).f3 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(AbstractList$Companion).n2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(AbstractList$Companion).s6 = function (startIndex, endIndex, size) {
    if (startIndex < 0 || endIndex > size) {
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('startIndex: ' + startIndex + ', endIndex: ' + endIndex + ', size: ' + size);
    }
    if (startIndex > endIndex) {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('startIndex: ' + startIndex + ' > endIndex: ' + endIndex);
    }
  };
  protoOf(AbstractList$Companion).l4 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(AbstractList$Companion).t2 = function (c) {
    var hashCode = 1;
    var _iterator__ex2g4s = c.h();
    while (_iterator__ex2g4s.i()) {
      var e = _iterator__ex2g4s.j();
      var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
      hashCode = imul(31, hashCode) + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(AbstractList$Companion).s2 = function (c, other) {
    if (!(c.m() === other.m()))
      return false;
    var otherIterator = other.h();
    var _iterator__ex2g4s = c.h();
    while (_iterator__ex2g4s.i()) {
      var elem = _iterator__ex2g4s.j();
      var elemOther = otherIterator.j();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var AbstractMap$Companion$instance;
  function AbstractMap$toString($this, entry) {
    return AbstractMap$toString_0($this, entry.j1()) + '=' + AbstractMap$toString_0($this, entry.k1());
  }
  function AbstractMap$toString_0($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function AbstractMap$implFindEntry($this, key) {
    var tmp0 = $this.n1();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (equals(element.j1(), key)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  }
  function AbstractMap$Companion() {
  }
  function AbstractMap$AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return AbstractMap$toString(this$0, it);
    };
  }
  function AbstractMap() {
    this.z2_1 = null;
    this.a3_1 = null;
  }
  protoOf(AbstractMap).l1 = function (key) {
    return !(AbstractMap$implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).b3 = function (entry) {
    if (!(!(entry == null) && isInterface(entry, Map$Entry)))
      return false;
    var key = entry.j1();
    var value = entry.k1();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).m1(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).l1(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) && isInterface(other, KtMap)))
      return false;
    if (!(this.m() === other.m()))
      return false;
    var tmp0 = other.n1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.l();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.h();
      while (_iterator__ex2g4s.i()) {
        var element = _iterator__ex2g4s.j();
        if (!this.b3(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).m1 = function (key) {
    var tmp0_safe_receiver = AbstractMap$implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.k1();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode_0(this.n1());
  };
  protoOf(AbstractMap).m = function () {
    return this.n1().m();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.n1();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$AbstractMap$toString$lambda(this));
  };
  var AbstractSet$Companion$instance;
  function AbstractSet$Companion() {
  }
  protoOf(AbstractSet$Companion).d3 = function (c) {
    var hashCode = 0;
    var _iterator__ex2g4s = c.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
      hashCode = hashCode + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(AbstractSet$Companion).c3 = function (c, other) {
    if (!(c.m() === other.m()))
      return false;
    return c.i1(other);
  };
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.m() - 1 | 0;
  }
  function throwIndexOverflow() {
    throw ArithmeticException$ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.l()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.m();
    var destination = Array(size);
    var iterator = collection.h();
    var index = 0;
    while (iterator.i()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.j();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function get_indices(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.m() - 1 | 0);
  }
  function emptyList() {
    return EmptyList$getInstance();
  }
  var EmptyList$instance;
  function EmptyList$getInstance() {
    if (EmptyList$instance == null)
      new EmptyList();
    return EmptyList$instance;
  }
  function EmptyList() {
    EmptyList$instance = this;
    this.f8_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, KtList)) {
      tmp = other.l();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).m = function () {
    return 0;
  };
  protoOf(EmptyList).l = function () {
    return true;
  };
  protoOf(EmptyList).k = function (index) {
    throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).h = function () {
    return EmptyIterator$instance;
  };
  protoOf(EmptyList).n = function (index) {
    if (!(index === 0))
      throw IndexOutOfBoundsException$IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
    return EmptyIterator$instance;
  };
  var EmptyIterator$instance;
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).i = function () {
    return false;
  };
  protoOf(EmptyIterator).j = function () {
    throw NoSuchElementException$NoSuchElementException_init_$Create$();
  };
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.m()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.k(0));
      default:
        return _this__u8e3s4;
    }
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.m();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.r(elements);
    else {
      var result = false;
      var _iterator__ex2g4s = elements.h();
      while (_iterator__ex2g4s.i()) {
        var item = _iterator__ex2g4s.j();
        if (_this__u8e3s4.g(item))
          result = true;
      }
      return result;
    }
  }
  function IntIterator() {
  }
  protoOf(IntIterator).j = function () {
    return this.g8();
  };
  function generateSequence(seedFunction, nextFunction) {
    return new GeneratorSequence(seedFunction, nextFunction);
  }
  function emptySequence() {
    return EmptySequence$instance;
  }
  function _no_name_provided_$calcNext_xsrigz($this) {
    $this.h8_1 = $this.i8_1 === -2 ? $this.j8_1.k8_1() : $this.j8_1.l8_1(ensureNotNull($this.h8_1));
    $this.i8_1 = $this.h8_1 == null ? 0 : 1;
  }
  function GeneratorSequence$iterator$1(this$0) {
    this.j8_1 = this$0;
    this.h8_1 = null;
    this.i8_1 = -2;
  }
  protoOf(GeneratorSequence$iterator$1).j = function () {
    if (this.i8_1 < 0) {
      _no_name_provided_$calcNext_xsrigz(this);
    }
    if (this.i8_1 === 0)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    var result = ensureNotNull(this.h8_1);
    this.i8_1 = -1;
    return result;
  };
  protoOf(GeneratorSequence$iterator$1).i = function () {
    if (this.i8_1 < 0) {
      _no_name_provided_$calcNext_xsrigz(this);
    }
    return this.i8_1 === 1;
  };
  function GeneratorSequence(getInitialValue, getNextValue) {
    this.k8_1 = getInitialValue;
    this.l8_1 = getNextValue;
  }
  protoOf(GeneratorSequence).h = function () {
    return new GeneratorSequence$iterator$1(this);
  };
  var EmptySequence$instance;
  function EmptySequence() {
  }
  protoOf(EmptySequence).h = function () {
    return EmptyIterator$instance;
  };
  protoOf(EmptySequence).t = function (n) {
    return EmptySequence$instance;
  };
  function DropTakeSequence() {
  }
  function TakeSequence$iterator$1(this$0) {
    this.m8_1 = this$0.p8_1;
    this.n8_1 = this$0.o8_1.h();
  }
  protoOf(TakeSequence$iterator$1).j = function () {
    if (this.m8_1 === 0)
      throw NoSuchElementException$NoSuchElementException_init_$Create$();
    this.m8_1 = this.m8_1 - 1 | 0;
    return this.n8_1.j();
  };
  protoOf(TakeSequence$iterator$1).i = function () {
    return this.m8_1 > 0 && this.n8_1.i();
  };
  function TakeSequence(sequence, count) {
    this.o8_1 = sequence;
    this.p8_1 = count;
    // Inline function 'kotlin.require' call
    if (!(this.p8_1 >= 0)) {
      var message = 'count must be non-negative, but was ' + this.p8_1 + '.';
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
  }
  protoOf(TakeSequence).t = function (n) {
    return n >= this.p8_1 ? this : new TakeSequence(this.o8_1, n);
  };
  protoOf(TakeSequence).h = function () {
    return new TakeSequence$iterator$1(this);
  };
  function TransformingSequence$iterator$1(this$0) {
    this.r8_1 = this$0;
    this.q8_1 = this$0.s8_1.h();
  }
  protoOf(TransformingSequence$iterator$1).j = function () {
    return this.r8_1.t8_1(this.q8_1.j());
  };
  protoOf(TransformingSequence$iterator$1).i = function () {
    return this.q8_1.i();
  };
  function TransformingSequence(sequence, transformer) {
    this.s8_1 = sequence;
    this.t8_1 = transformer;
  }
  protoOf(TransformingSequence).h = function () {
    return new TransformingSequence$iterator$1(this);
  };
  function emptySet() {
    return EmptySet$getInstance();
  }
  function optimizeReadOnlySet(_this__u8e3s4) {
    switch (_this__u8e3s4.m()) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4.h().j());
      default:
        return _this__u8e3s4;
    }
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet$HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  var EmptySet$instance;
  function EmptySet$getInstance() {
    if (EmptySet$instance == null)
      new EmptySet();
    return EmptySet$instance;
  }
  function EmptySet() {
    EmptySet$instance = this;
    this.u8_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) && isInterface(other, KtSet)) {
      tmp = other.l();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).m = function () {
    return 0;
  };
  protoOf(EmptySet).l = function () {
    return true;
  };
  protoOf(EmptySet).v8 = function (element) {
    return false;
  };
  protoOf(EmptySet).h1 = function (element) {
    if (!false)
      return false;
    var tmp = ensureNotNull(element);
    var tmp_0;
    if (false) {
      tmp_0 = tmp;
    } else {
      tmp_0 = THROW_CCE();
    }
    return this.v8(tmp_0);
  };
  protoOf(EmptySet).w8 = function (elements) {
    return elements.l();
  };
  protoOf(EmptySet).i1 = function (elements) {
    return this.w8(elements);
  };
  protoOf(EmptySet).h = function () {
    return EmptyIterator$instance;
  };
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  var IntRange$Companion$instance;
  function IntRange$Companion$getInstance() {
    IntRange$static_init();
    return IntRange$Companion$instance;
  }
  var IntRange$static_init_state;
  function IntRange$static_init() {
    var state = IntRange$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(IntRange);
    }
    IntRange$static_init_state = 0;
    try {
      if (IntRange$Companion$instance == null)
        new IntRange$Companion();
    } catch ($p) {
      var reason = $p;
      IntRange$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  function IntRange$Companion() {
    IntRange$Companion$instance = this;
    this.x8_1 = new IntRange(1, 0);
  }
  function IntRange(start, endInclusive) {
    IntRange$Companion$getInstance();
    IntRange$static_init();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).l7 = function () {
    return this.y8_1;
  };
  protoOf(IntRange).m7 = function () {
    return this.z8_1;
  };
  protoOf(IntRange).l = function () {
    return this.y8_1 > this.z8_1;
  };
  protoOf(IntRange).equals = function (other) {
    return protoOf(IntProgression).equals.call(this, other);
  };
  protoOf(IntRange).hashCode = function () {
    return protoOf(IntProgression).hashCode.call(this);
  };
  protoOf(IntRange).toString = function () {
    return '' + this.y8_1 + '..' + this.z8_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.b9_1 = step;
    this.c9_1 = last;
    this.d9_1 = this.b9_1 > 0 ? first <= last : first >= last;
    this.e9_1 = this.d9_1 ? first : this.c9_1;
  }
  protoOf(IntProgressionIterator).i = function () {
    return this.d9_1;
  };
  protoOf(IntProgressionIterator).g8 = function () {
    var value = this.e9_1;
    if (value === this.c9_1) {
      if (!this.d9_1)
        throw NoSuchElementException$NoSuchElementException_init_$Create$();
      this.d9_1 = false;
    } else {
      this.e9_1 = this.e9_1 + this.b9_1 | 0;
    }
    return value;
  };
  var IntProgression$Companion$instance;
  function IntProgression$Companion() {
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.y8_1 = start;
    this.z8_1 = getProgressionLastElement(start, endInclusive, step);
    this.a9_1 = step;
  }
  protoOf(IntProgression).h = function () {
    return new IntProgressionIterator(this.y8_1, this.z8_1, this.a9_1);
  };
  protoOf(IntProgression).l = function () {
    return this.a9_1 > 0 ? this.y8_1 > this.z8_1 : this.y8_1 < this.z8_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.l() && other.l() || (this.y8_1 === other.y8_1 && this.z8_1 === other.z8_1 && this.a9_1 === other.a9_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.l() ? -1 : imul(31, imul(31, this.y8_1) + this.z8_1 | 0) + this.a9_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.a9_1 > 0 ? '' + this.y8_1 + '..' + this.z8_1 + ' step ' + this.a9_1 : '' + this.y8_1 + ' downTo ' + this.z8_1 + ' step ' + (-this.a9_1 | 0);
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.f(transform(element));
    else {
      if (element == null || isCharSequence(element))
        _this__u8e3s4.f(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.j5(element.u_1);
        else {
          _this__u8e3s4.f(toString_1(element));
        }
      }
    }
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$1 = toString(thisUpper).toLowerCase();
      var tmp_0 = charCodeAt(tmp$ret$1, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$5 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
    }
    return tmp;
  }
  function toIntOrNull(_this__u8e3s4) {
    return toIntOrNull_0(_this__u8e3s4, 10);
  }
  function numberFormatError(input) {
    throw NumberFormatException$NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
  }
  function toIntOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char$compareTo_impl_dm7mnv(firstChar, Char$__init__impl__fq95zl(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === Char$__init__impl__fq95zl(45)) {
        isNegative = true;
        limit = -2147483648;
      } else if (firstChar === Char$__init__impl__fq95zl(43)) {
        isNegative = false;
        limit = -2147483647;
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = -2147483647;
    }
    var limitForMaxRadix = -59652323;
    var limitBeforeMul = limitForMaxRadix;
    var result = 0;
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result < limitBeforeMul) {
          if (limitBeforeMul === limitForMaxRadix) {
            limitBeforeMul = limit / radix | 0;
            if (result < limitBeforeMul) {
              return null;
            }
          } else {
            return null;
          }
        }
        result = imul(result, radix);
        if (result < (limit + digit | 0))
          return null;
        result = result - digit | 0;
      }
       while (inductionVariable < length);
    return isNegative ? result : -result | 0;
  }
  function padStart(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? Char$__init__impl__fq95zl(32) : padChar;
    return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
  }
  function trim(_this__u8e3s4) {
    // Inline function 'kotlin.text.trim' call
    var startIndex = 0;
    var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
    var startFound = false;
    $l$loop: while (startIndex <= endIndex) {
      var index = !startFound ? startIndex : endIndex;
      var p0 = charSequenceGet(_this__u8e3s4, index);
      var match = isWhitespace(p0);
      if (!startFound) {
        if (!match)
          startFound = true;
        else
          startIndex = startIndex + 1 | 0;
      } else {
        if (!match)
          break $l$loop;
        else
          endIndex = endIndex - 1 | 0;
      }
    }
    return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
  }
  function padStart_0(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? Char$__init__impl__fq95zl(32) : padChar;
    if (length < 0)
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
    if (length <= charSequenceLength(_this__u8e3s4))
      return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
    var sb = StringBuilder$StringBuilder_init_$Create$(length);
    var inductionVariable = 1;
    var last = length - charSequenceLength(_this__u8e3s4) | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sb.j5(padChar);
      }
       while (!(i === last));
    sb.f(_this__u8e3s4);
    return sb;
  }
  function contains(_this__u8e3s4, char, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return indexOf_0(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
  }
  function requireNonNegativeLimit(limit) {
    // Inline function 'kotlin.require' call
    if (!(limit >= 0)) {
      var message = 'Limit must be non-negative, but was ' + limit;
      throw IllegalArgumentException$IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit$instance;
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function indexOf_0(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast(startIndex, 0);
    var last = get_lastIndex_0(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$3 = true;
              break $l$block;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function MatchNamedGroupCollection() {
  }
  function Pair(first, second) {
    this.f9_1 = first;
    this.g9_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.f9_1) + ', ' + toString_0(this.g9_1) + ')';
  };
  protoOf(Pair).h9 = function () {
    return this.f9_1;
  };
  protoOf(Pair).i9 = function () {
    return this.g9_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.f9_1 == null ? 0 : hashCode_0(this.f9_1);
    result = imul(result, 31) + (this.g9_1 == null ? 0 : hashCode_0(this.g9_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    if (!equals(this.f9_1, other.f9_1))
      return false;
    if (!equals(this.g9_1, other.g9_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function HeartbeatPoint(x, y) {
    this.j9_1 = x;
    this.k9_1 = y;
  }
  protoOf(HeartbeatPoint).toString = function () {
    return 'HeartbeatPoint(' + 'x=' + this.j9_1 + ', ' + 'y=' + this.k9_1 + ')';
  };
  protoOf(HeartbeatPoint).hashCode = function () {
    var result = getNumberHashCode(this.j9_1);
    result = imul(result, 31) + getNumberHashCode(this.k9_1) | 0;
    return result;
  };
  protoOf(HeartbeatPoint).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof HeartbeatPoint))
      return false;
    if (!equals(this.j9_1, other.j9_1))
      return false;
    if (!equals(this.k9_1, other.k9_1))
      return false;
    return true;
  };
  var HeartbeatLook$instance;
  function HeartbeatLook$getInstance() {
    if (HeartbeatLook$instance == null)
      new HeartbeatLook();
    return HeartbeatLook$instance;
  }
  function HeartbeatLook() {
    HeartbeatLook$instance = this;
    this.l9_1 = 400;
    this.m9_1 = 900;
    this.n9_1 = 2883402;
    this.o9_1 = 14221276;
    this.p9_1 = 16777215;
    this.q9_1 = 0.13;
    this.r9_1 = 0.26;
    this.s9_1 = 0.28;
    this.t9_1 = 0.35;
    this.u9_1 = 12.0;
    this.v9_1 = 2.0;
    this.w9_1 = 7.0;
    this.x9_1 = 3.0;
    this.y9_1 = 11.0;
    this.z9_1 = listOf_0([1.0, 0.6]);
    this.aa_1 = listOf_0([to(0.0, 0.0), to(0.18, 0.0), to(0.25, 0.16), to(0.32, 0.0), to(0.4, 0.0), to(0.44, -0.14), to(0.5, 1.0), to(0.57, -0.42), to(0.62, 0.0), to(0.72, 0.0), to(0.8, 0.24), to(0.88, 0.0), to(1.0, 0.0)]);
  }
  protoOf(HeartbeatLook).ba = function (width, height) {
    var beatWidth = width / this.z9_1.m();
    var restingY = height * 0.62;
    var peak = height * 0.36;
    // Inline function 'kotlin.collections.flatMapIndexed' call
    var tmp0 = this.z9_1;
    // Inline function 'kotlin.collections.flatMapIndexedTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    var index = 0;
    var _iterator__ex2g4s = tmp0.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var beat = checkIndexOverflow(_unary__edvuaz);
      // Inline function 'kotlin.collections.map' call
      var this_0 = HeartbeatLook$getInstance().aa_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s_0 = this_0.h();
      while (_iterator__ex2g4s_0.i()) {
        var item = _iterator__ex2g4s_0.j();
        var across = item.h9();
        var up = item.i9();
        var tmp$ret$5 = new HeartbeatPoint((beat + across) * beatWidth, restingY - up * peak * element);
        destination_0.g(tmp$ret$5);
      }
      var list = destination_0;
      addAll(destination, list);
    }
    return destination;
  };
  function heartbeatSvgPath(width, height) {
    var tmp = HeartbeatLook$getInstance().ba(width, height);
    return joinToString_0(tmp, ' ', 'M', VOID, VOID, VOID, heartbeatSvgPath$lambda);
  }
  function cssColor(rgb) {
    return '#' + padStart(toString_2(rgb, 16), 6, Char$__init__impl__fq95zl(48));
  }
  function cssColor_0(rgb, alpha) {
    var tmp = rgb >> 16;
    var tmp_0 = rgb >> 8 & 255;
    var tmp_1 = rgb & 255;
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = alpha * 100;
    return 'rgb(' + tmp + ' ' + tmp_0 + ' ' + tmp_1 + ' / ' + roundToInt(this_0) + '%)';
  }
  function oneDecimal(value) {
    // Inline function 'kotlin.math.roundToInt' call
    var this_0 = value * 10;
    var tenths = roundToInt(this_0);
    return (tenths % 10 | 0) === 0 ? '' + (tenths / 10 | 0) : '' + (tenths / 10 | 0) + '.' + (tenths % 10 | 0);
  }
  function heartbeatSvgPath$lambda(it) {
    return oneDecimal(it.j9_1) + ' ' + oneDecimal(it.k9_1);
  }
  function Task(text, id) {
    id = id === VOID ? newTaskId() : id;
    this.ca_1 = text;
    this.da_1 = id;
  }
  protoOf(Task).toString = function () {
    return 'Task(' + 'text=' + this.ca_1 + ', ' + 'id=' + this.da_1 + ')';
  };
  protoOf(Task).hashCode = function () {
    var result = getStringHashCode(this.ca_1);
    result = imul(result, 31) + getStringHashCode(this.da_1) | 0;
    return result;
  };
  protoOf(Task).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Task))
      return false;
    if (!(this.ca_1 === other.ca_1))
      return false;
    if (!(this.da_1 === other.da_1))
      return false;
    return true;
  };
  function StackChange$Added(index, count) {
    count = count === VOID ? 1 : count;
    this.ea_1 = index;
    this.fa_1 = count;
  }
  protoOf(StackChange$Added).toString = function () {
    return 'Added(' + 'index=' + this.ea_1 + ', ' + 'count=' + this.fa_1 + ')';
  };
  protoOf(StackChange$Added).hashCode = function () {
    var result = this.ea_1;
    result = imul(result, 31) + this.fa_1 | 0;
    return result;
  };
  protoOf(StackChange$Added).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof StackChange$Added))
      return false;
    if (!(this.ea_1 === other.ea_1))
      return false;
    if (!(this.fa_1 === other.fa_1))
      return false;
    return true;
  };
  function StackChange$Completed(task) {
    this.ga_1 = task;
  }
  protoOf(StackChange$Completed).toString = function () {
    return 'Completed(' + 'task=' + this.ga_1.toString() + ')';
  };
  protoOf(StackChange$Completed).hashCode = function () {
    return this.ga_1.hashCode();
  };
  protoOf(StackChange$Completed).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof StackChange$Completed))
      return false;
    if (!this.ga_1.equals(other.ga_1))
      return false;
    return true;
  };
  function StackChange$Deleted(task) {
    this.ha_1 = task;
  }
  protoOf(StackChange$Deleted).toString = function () {
    return 'Deleted(' + 'task=' + this.ha_1.toString() + ')';
  };
  protoOf(StackChange$Deleted).hashCode = function () {
    return this.ha_1.hashCode();
  };
  protoOf(StackChange$Deleted).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof StackChange$Deleted))
      return false;
    if (!this.ha_1.equals(other.ha_1))
      return false;
    return true;
  };
  function StackChange$Reordered(previousIds) {
    this.ia_1 = previousIds;
  }
  protoOf(StackChange$Reordered).toString = function () {
    return 'Reordered(' + 'previousIds=' + toString_1(this.ia_1) + ')';
  };
  protoOf(StackChange$Reordered).hashCode = function () {
    return hashCode_0(this.ia_1);
  };
  protoOf(StackChange$Reordered).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof StackChange$Reordered))
      return false;
    if (!equals(this.ia_1, other.ia_1))
      return false;
    return true;
  };
  var TaskStack$Companion$instance;
  var TaskStack$static_init_state;
  function TaskStack$newTasks($this, texts) {
    // Inline function 'kotlin.collections.mapNotNull' call
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = texts.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var tmp0_safe_receiver = normalizeTaskText(element);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.g(tmp0_safe_receiver);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
    var _iterator__ex2g4s_0 = destination.h();
    while (_iterator__ex2g4s_0.i()) {
      var item = _iterator__ex2g4s_0.j();
      var tmp$ret$9 = new Task(item);
      destination_0.g(tmp$ret$9);
    }
    return destination_0;
  }
  function TaskStack$addAt($this, index, newTasks) {
    if (newTasks.l())
      return $this;
    return $this.na(withTasksAt($this.ja_1, index, newTasks), TaskStack$historyWith($this, new StackChange$Added(index, newTasks.m())));
  }
  function TaskStack$tasksBefore($this, change) {
    var tmp;
    if (change instanceof StackChange$Added) {
      tmp = plus(take($this.ja_1, change.ea_1), drop($this.ja_1, change.ea_1 + change.fa_1 | 0));
    } else {
      if (change instanceof StackChange$Completed) {
        tmp = withTasksAt($this.ja_1, 0, listOf(change.ga_1));
      } else {
        if (change instanceof StackChange$Deleted) {
          tmp = withTasksAt($this.ja_1, 0, listOf(change.ha_1));
        } else {
          if (change instanceof StackChange$Reordered) {
            tmp = inOrderOf($this.ja_1, change.ia_1);
          } else {
            throwNoWhenBranchMatchedException(change);
          }
        }
      }
    }
    return tmp;
  }
  function TaskStack$historyWith($this, change) {
    return takeLast(plus_0($this.ka_1, change), 20);
  }
  function TaskStack$Companion() {
    this.oa_1 = 20;
  }
  function TaskStack(tasks, history, isPulseOn, pulseSeconds) {
    tasks = tasks === VOID ? emptyList() : tasks;
    history = history === VOID ? emptyList() : history;
    isPulseOn = isPulseOn === VOID ? false : isPulseOn;
    pulseSeconds = pulseSeconds === VOID ? 10 : pulseSeconds;
    this.ja_1 = tasks;
    this.ka_1 = history;
    this.la_1 = isPulseOn;
    this.ma_1 = pulseSeconds;
  }
  protoOf(TaskStack).pa = function () {
    return firstOrNull(this.ja_1);
  };
  protoOf(TaskStack).qa = function () {
    return this.la_1 && !(this.pa() == null);
  };
  protoOf(TaskStack).ra = function () {
    var tmp;
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.ka_1.l()) {
      tmp = !(last(this.ka_1) instanceof StackChange$Added);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(TaskStack).sa = function (previous) {
    var tmp;
    var tmp_0;
    if (lastOrNull(this.ka_1) instanceof StackChange$Added) {
      tmp_0 = this.ka_1.m() >= previous.ka_1.m();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = this.ja_1.m() > previous.ja_1.m();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(TaskStack).ta = function (texts) {
    return this.ua(TaskStack$newTasks(this, texts));
  };
  protoOf(TaskStack).ua = function (newTasks) {
    return TaskStack$addAt(this, 0, newTasks);
  };
  protoOf(TaskStack).va = function (texts) {
    return this.wa(TaskStack$newTasks(this, texts));
  };
  protoOf(TaskStack).wa = function (newTasks) {
    // Inline function 'kotlin.comparisons.minOf' call
    var b = this.ja_1.m();
    var tmp$ret$0 = Math.min(1, b);
    return TaskStack$addAt(this, tmp$ret$0, newTasks);
  };
  protoOf(TaskStack).xa = function () {
    var tmp0_elvis_lhs = this.pa();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return this;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var completed = tmp;
    return this.na(drop(this.ja_1, 1), TaskStack$historyWith(this, new StackChange$Completed(completed)));
  };
  protoOf(TaskStack).ya = function () {
    var tmp0_elvis_lhs = this.pa();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return this;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var deleted = tmp;
    return this.na(drop(this.ja_1, 1), TaskStack$historyWith(this, new StackChange$Deleted(deleted)));
  };
  protoOf(TaskStack).za = function (ids) {
    var reordered = inOrderOf(this.ja_1, ids);
    if (equals(reordered, this.ja_1))
      return this;
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.ja_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var tmp$ret$2 = item.da_1;
      destination.g(tmp$ret$2);
    }
    return this.na(reordered, TaskStack$historyWith(this, new StackChange$Reordered(destination)));
  };
  protoOf(TaskStack).ab = function () {
    var tmp0_elvis_lhs = lastOrNull(this.ka_1);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return this;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var lastChange = tmp;
    return this.na(TaskStack$tasksBefore(this, lastChange), dropLast(this.ka_1, 1));
  };
  protoOf(TaskStack).bb = function (isOn) {
    return this.na(VOID, VOID, isOn);
  };
  protoOf(TaskStack).cb = function (tasks, history, isPulseOn, pulseSeconds) {
    return new TaskStack(tasks, history, isPulseOn, pulseSeconds);
  };
  protoOf(TaskStack).na = function (tasks, history, isPulseOn, pulseSeconds, $super) {
    tasks = tasks === VOID ? this.ja_1 : tasks;
    history = history === VOID ? this.ka_1 : history;
    isPulseOn = isPulseOn === VOID ? this.la_1 : isPulseOn;
    pulseSeconds = pulseSeconds === VOID ? this.ma_1 : pulseSeconds;
    return $super === VOID ? this.cb(tasks, history, isPulseOn, pulseSeconds) : $super.cb.call(this, tasks, history, isPulseOn, pulseSeconds);
  };
  protoOf(TaskStack).toString = function () {
    return 'TaskStack(' + 'tasks=' + toString_1(this.ja_1) + ', ' + 'history=' + toString_1(this.ka_1) + ', ' + 'isPulseOn=' + this.la_1 + ', ' + 'pulseSeconds=' + this.ma_1 + ')';
  };
  protoOf(TaskStack).hashCode = function () {
    var result = hashCode_0(this.ja_1);
    result = imul(result, 31) + hashCode_0(this.ka_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.la_1) | 0;
    result = imul(result, 31) + this.ma_1 | 0;
    return result;
  };
  protoOf(TaskStack).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof TaskStack))
      return false;
    if (!equals(this.ja_1, other.ja_1))
      return false;
    if (!equals(this.ka_1, other.ka_1))
      return false;
    if (!(this.la_1 === other.la_1))
      return false;
    if (!(this.ma_1 === other.ma_1))
      return false;
    return true;
  };
  function withTasksAt(_this__u8e3s4, index, added) {
    return plus(plus(take(_this__u8e3s4, index), added), drop(_this__u8e3s4, index));
  }
  function inOrderOf(_this__u8e3s4, ids) {
    // Inline function 'kotlin.collections.associateBy' call
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(_this__u8e3s4, 10)), 16);
    // Inline function 'kotlin.collections.associateByTo' call
    var destination = LinkedHashMap$LinkedHashMap_init_$Create$_0(capacity);
    var _iterator__ex2g4s = _this__u8e3s4.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var tmp$ret$2 = element.da_1;
      destination.y2(tmp$ret$2, element);
    }
    var taskById = destination;
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0 = distinct(ids);
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination_0 = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s_0 = tmp0.h();
    while (_iterator__ex2g4s_0.i()) {
      var element_0 = _iterator__ex2g4s_0.j();
      var tmp0_safe_receiver = taskById.m1(element_0);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination_0.g(tmp0_safe_receiver);
      }
    }
    var named = destination_0;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(named, 10));
    var _iterator__ex2g4s_1 = named.h();
    while (_iterator__ex2g4s_1.i()) {
      var item = _iterator__ex2g4s_1.j();
      var tmp$ret$12 = item.da_1;
      destination_1.g(tmp$ret$12);
    }
    var namedIds = toSet(destination_1);
    var inOrder = named.h();
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_2 = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(_this__u8e3s4, 10));
    var _iterator__ex2g4s_2 = _this__u8e3s4.h();
    while (_iterator__ex2g4s_2.i()) {
      var item_0 = _iterator__ex2g4s_2.j();
      var tmp$ret$15 = namedIds.h1(item_0.da_1) ? inOrder.j() : item_0;
      destination_2.g(tmp$ret$15);
    }
    return destination_2;
  }
  function moved(_this__u8e3s4, from, to) {
    // Inline function 'kotlin.apply' call
    var this_0 = toMutableList(_this__u8e3s4);
    this_0.p2(to, this_0.q2(from));
    return this_0;
  }
  function get_whitespace() {
    _init_properties_TaskText_kt__m6ljsi();
    return whitespace;
  }
  var whitespace;
  function get_taskVerbs() {
    _init_properties_TaskText_kt__m6ljsi();
    return taskVerbs;
  }
  var taskVerbs;
  function get_misheardThen() {
    _init_properties_TaskText_kt__m6ljsi();
    return misheardThen;
  }
  var misheardThen;
  function get_thenSeparator() {
    _init_properties_TaskText_kt__m6ljsi();
    return thenSeparator;
  }
  var thenSeparator;
  function get_strayJoiner() {
    _init_properties_TaskText_kt__m6ljsi();
    return strayJoiner;
  }
  var strayJoiner;
  function get_looseThen() {
    _init_properties_TaskText_kt__m6ljsi();
    return looseThen;
  }
  var looseThen;
  function get_andSeparator() {
    _init_properties_TaskText_kt__m6ljsi();
    return andSeparator;
  }
  var andSeparator;
  function normalizeTaskText(text) {
    _init_properties_TaskText_kt__m6ljsi();
    var tmp;
    if (text == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.text.replace' call
      tmp = get_whitespace().f7(text, ' ');
    }
    var tmp1_safe_receiver = tmp;
    var tmp_0;
    if (tmp1_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.text.trim' call
      tmp_0 = toString_1(trim(isCharSequence(tmp1_safe_receiver) ? tmp1_safe_receiver : THROW_CCE()));
    }
    var tmp2_safe_receiver = tmp_0;
    var tmp_1;
    if (tmp2_safe_receiver == null) {
      tmp_1 = null;
    } else {
      // Inline function 'kotlin.text.ifEmpty' call
      var tmp_2;
      // Inline function 'kotlin.text.isEmpty' call
      if (charSequenceLength(tmp2_safe_receiver) === 0) {
        tmp_2 = null;
      } else {
        tmp_2 = tmp2_safe_receiver;
      }
      tmp_1 = tmp_2;
    }
    return tmp_1;
  }
  function splitSpokenTasks(text) {
    _init_properties_TaskText_kt__m6ljsi();
    // Inline function 'kotlin.text.split' call
    // Inline function 'kotlin.collections.mapNotNull' call
    var tmp0 = get_thenSeparator().n7(text, 0);
    // Inline function 'kotlin.collections.mapNotNullTo' call
    var destination = ArrayList$ArrayList_init_$Create$();
    // Inline function 'kotlin.collections.forEach' call
    var _iterator__ex2g4s = tmp0.h();
    while (_iterator__ex2g4s.i()) {
      var element = _iterator__ex2g4s.j();
      var tmp0_safe_receiver = withoutStrayJoiners(element);
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        destination.g(tmp0_safe_receiver);
      }
    }
    var tasks = destination;
    var tmp;
    if (tasks.m() > 1) {
      // Inline function 'kotlin.collections.flatMap' call
      // Inline function 'kotlin.collections.flatMapTo' call
      var destination_0 = ArrayList$ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = tasks.h();
      while (_iterator__ex2g4s_0.i()) {
        var element_0 = _iterator__ex2g4s_0.j();
        // Inline function 'kotlin.text.split' call
        var list = get_andSeparator().n7(element_0, 0);
        addAll(destination_0, list);
      }
      tmp = destination_0;
    } else {
      tmp = listOf(withoutLooseThen(text));
    }
    return tmp;
  }
  function withoutStrayJoiners(task) {
    _init_properties_TaskText_kt__m6ljsi();
    // Inline function 'kotlin.text.replace' call
    var tmp$ret$0 = get_strayJoiner().f7(task, '');
    return normalizeTaskText(tmp$ret$0);
  }
  function withoutLooseThen(text) {
    _init_properties_TaskText_kt__m6ljsi();
    // Inline function 'kotlin.text.replace' call
    var tmp$ret$0 = get_looseThen().f7(text, '');
    var tmp0_elvis_lhs = normalizeTaskText(tmp$ret$0);
    return tmp0_elvis_lhs == null ? text : tmp0_elvis_lhs;
  }
  var properties_initialized_TaskText_kt_dfwlrg;
  function _init_properties_TaskText_kt__m6ljsi() {
    var state = properties_initialized_TaskText_kt_dfwlrg;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_TaskText_kt_dfwlrg = 0;
    try {
      whitespace = Regex$Regex_init_$Create$_0('\\s+');
      taskVerbs = listOf_0(['book', 'bring', 'buy', 'call', 'check', 'clean', 'cook', 'do', 'drive', 'drop', 'eat', 'email', 'feed', 'find', 'finish', 'fix', 'get', 'go', 'grab', 'make', 'move', 'order', 'pack', 'pay', 'pick', 'put', 'return', 'schedule', 'send', 'set', 'shave', 'shower', 'start', 'take', 'turn', 'walk', 'wrap', 'write']);
      misheardThen = 'and[\\s,;.]+than|(?<!\\b(?:rather|other|more|less|better) )than(?=\\s+(?:' + joinToString_0(get_taskVerbs(), '|') + ')\\b)';
      thenSeparator = Regex$Regex_init_$Create$('[\\s,;.]*\\b(?:(?:and[\\s,;.]+)?then|' + get_misheardThen() + ')\\b[\\s,;.]*', RegexOption$IGNORE_CASE$getInstance());
      strayJoiner = Regex$Regex_init_$Create$('^(?:and\\b)?[\\s,;]+|[\\s,;]+(?:and)?[\\s,;]*$', RegexOption$IGNORE_CASE$getInstance());
      looseThen = Regex$Regex_init_$Create$('^[\\s,;.]*(?:and[\\s,;.]+)?then\\b[\\s,;.]*|(?<!\\bnow)[\\s,;.]+and[\\s,;.]+then[\\s,;.]*$', RegexOption$IGNORE_CASE$getInstance());
      andSeparator = Regex$Regex_init_$Create$('(?<!\\b(?:go|come|run|try))[\\s,]+and\\s+(?=(?:' + joinToString_0(get_taskVerbs(), '|') + ')\\b)', RegexOption$IGNORE_CASE$getInstance());
    } catch ($p) {
      var reason = $p;
      properties_initialized_TaskText_kt_dfwlrg = 2;
      staticInitializationFailure(reason);
    }
  }
  var WayBack$static_init_state;
  function WayBack$static_init() {
    var state = WayBack$static_init_state;
    if (!state)
      return Unit$instance;
    if (state === 2) {
      staticInitializationFailureWithClassName(WayBack);
    }
    WayBack$static_init_state = 0;
    try {
      WayBack$Cancel$instance = new WayBack('Cancel', 0);
      WayBack$Undo$instance = new WayBack('Undo', 1);
    } catch ($p) {
      var reason = $p;
      WayBack$static_init_state = 2;
      staticInitializationFailure(reason);
    }
  }
  var WayBack$Cancel$instance;
  var WayBack$Undo$instance;
  function WayBack$Cancel$getInstance() {
    WayBack$static_init();
    return WayBack$Cancel$instance;
  }
  function WayBack$Undo$getInstance() {
    WayBack$static_init();
    return WayBack$Undo$instance;
  }
  function WayBack(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function wayBackAfter(previous, stack) {
    return stack.sa(previous) ? WayBack$Cancel$getInstance() : stack.ra() ? WayBack$Undo$getInstance() : null;
  }
  var lastId;
  function newTaskId() {
    lastId = lastId + 1 | 0;
    return lastId.toString();
  }
  function get_timings() {
    _init_properties_Web_kt__m3s4ta();
    return timings;
  }
  var timings;
  function get_heartPath() {
    _init_properties_Web_kt__m3s4ta();
    return heartPath;
  }
  var heartPath;
  function get_heartViewSize() {
    _init_properties_Web_kt__m3s4ta();
    return heartViewSize;
  }
  var heartViewSize;
  function get_undoPath() {
    _init_properties_Web_kt__m3s4ta();
    return undoPath;
  }
  var undoPath;
  function get_undoViewSize() {
    _init_properties_Web_kt__m3s4ta();
    return undoViewSize;
  }
  var undoViewSize;
  function get_handlePath() {
    _init_properties_Web_kt__m3s4ta();
    return handlePath;
  }
  var handlePath;
  function get_handleViewSize() {
    _init_properties_Web_kt__m3s4ta();
    return handleViewSize;
  }
  var handleViewSize;
  function WebStack$change($this, change) {
    $this.eb_1 = $this.db_1;
    $this.db_1 = change($this.db_1);
  }
  function WebStack$tasksIn($this, words, isTyped) {
    return isTyped ? listOf(words) : splitSpokenTasks(words);
  }
  function WebStack$WebStack$add$lambda(this$0, $words, $isTyped) {
    return function ($this$change) {
      return $this$change.ta(WebStack$tasksIn(this$0, $words, $isTyped));
    };
  }
  function WebStack$WebStack$insert$lambda(this$0, $words, $isTyped) {
    return function ($this$change) {
      return $this$change.va(WebStack$tasksIn(this$0, $words, $isTyped));
    };
  }
  function WebStack$WebStack$finish$lambda($this$change) {
    return $this$change.xa();
  }
  function WebStack$WebStack$delete$lambda($this$change) {
    return $this$change.ya();
  }
  function WebStack$WebStack$move$lambda($from, $to) {
    return function ($this$change) {
      // Inline function 'kotlin.collections.map' call
      var this_0 = $this$change.ja_1;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.h();
      while (_iterator__ex2g4s.i()) {
        var item = _iterator__ex2g4s.j();
        var tmp$ret$2 = item.da_1;
        destination.g(tmp$ret$2);
      }
      return $this$change.za(moved(destination, $from, $to));
    };
  }
  function WebStack$WebStack$undo$lambda($this$change) {
    return $this$change.ab();
  }
  function WebStack(names) {
    this.db_1 = (new TaskStack()).ta(toList(names));
    this.eb_1 = this.db_1;
  }
  protoOf(WebStack).fb = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.db_1.ja_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList$ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.h();
    while (_iterator__ex2g4s.i()) {
      var item = _iterator__ex2g4s.j();
      var tmp$ret$2 = item.ca_1;
      destination.g(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(destination);
  };
  protoOf(WebStack).gb = function () {
    return this.db_1.la_1;
  };
  protoOf(WebStack).qa = function () {
    return this.db_1.qa();
  };
  protoOf(WebStack).hb = function () {
    var tmp0_safe_receiver = wayBackAfter(this.eb_1, this.db_1);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o1_1;
  };
  protoOf(WebStack).add = function (words, isTyped) {
    return WebStack$change(this, WebStack$WebStack$add$lambda(this, words, isTyped));
  };
  protoOf(WebStack).insert = function (words, isTyped) {
    return WebStack$change(this, WebStack$WebStack$insert$lambda(this, words, isTyped));
  };
  protoOf(WebStack).finish = function () {
    return WebStack$change(this, WebStack$WebStack$finish$lambda);
  };
  protoOf(WebStack).delete = function () {
    return WebStack$change(this, WebStack$WebStack$delete$lambda);
  };
  protoOf(WebStack).move = function (from, to) {
    return WebStack$change(this, WebStack$WebStack$move$lambda(from, to));
  };
  protoOf(WebStack).undo = function () {
    return WebStack$change(this, WebStack$WebStack$undo$lambda);
  };
  protoOf(WebStack).setPulse = function (isOn) {
    this.db_1 = this.db_1.bb(isOn);
  };
  function WebTimings() {
    this.wayBackMilliseconds = 5000;
    this.pulseSeconds = 10;
    this.heartbeatMilliseconds = 1300;
  }
  protoOf(WebTimings).ib = function () {
    return this.wayBackMilliseconds;
  };
  protoOf(WebTimings).jb = function () {
    return this.pulseSeconds;
  };
  protoOf(WebTimings).kb = function () {
    return this.heartbeatMilliseconds;
  };
  function heartbeatPath(width, height) {
    _init_properties_Web_kt__m3s4ta();
    return heartbeatSvgPath(width, height);
  }
  function setLook(setProperty) {
    _init_properties_Web_kt__m3s4ta();
    setProperty('--beat-green', cssColor(2883402));
    setProperty('--beat-dot', cssColor(14221276));
    setProperty('--beat-grid', cssColor_0(2883402, 0.13));
    setProperty('--beat-rest', cssColor_0(16777215, 0.26));
    setProperty('--beat-sweep', '400ms');
    setProperty('--pulse-on', cssColor(2883402));
    setProperty('--pulse-off', cssColor(12106950));
    setProperty('--delete-red', cssColor(16730955));
    setProperty('--beat-fade', '900ms');
  }
  var properties_initialized_Web_kt_ujaeyk;
  function _init_properties_Web_kt__m3s4ta() {
    var state = properties_initialized_Web_kt_ujaeyk;
    if (!state)
      return Unit$instance;
    if (state === 2)
      staticInitializationFailureWithClassName();
    properties_initialized_Web_kt_ujaeyk = 0;
    try {
      timings = new WebTimings();
      heartPath = 'M12 21 10.5 19.7C5.4 15 2 12 2 8.2 2 5.1 4.4 2.7 7.5 2.7 9.2 2.7 10.9 3.5 12 4.8 13.1 3.5 14.8 2.7 16.5 2.7 19.6 2.7 22 5.1 22 8.2 22 12 18.6 15 13.5 19.7Z';
      heartViewSize = 24;
      undoPath = 'M12.5 8C9.85 8 7.45 8.99 5.6 10.6L2 7V16H11L7.38 12.38C8.77 11.22 10.54 10.5 12.5 10.5 16.04 10.5 19.05 12.81 20.1 16L22.47 15.22C21.08 11.03 17.15 8 12.5 8Z';
      undoViewSize = 24;
      handlePath = 'M8.5 3.7a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 1 0 0-3.6ZM15.5 3.7a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 1 0 0-3.6ZM8.5 10.2a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 1 0 0-3.6ZM15.5 10.2a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 1 0 0-3.6ZM8.5 16.7a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 1 0 0-3.6ZM15.5 16.7a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 1 0 0-3.6Z';
      handleViewSize = 24;
    } catch ($p) {
      var reason = $p;
      properties_initialized_Web_kt_ujaeyk = 2;
      staticInitializationFailure(reason);
    }
  }
  //region block: post-declaration
  protoOf(InternalHashMap).u3 = containsAllEntries;
  defineProp(protoOf(WebStack), 'tasks', protoOf(WebStack).fb);
  defineProp(protoOf(WebStack), 'isPulseOn', protoOf(WebStack).gb);
  defineProp(protoOf(WebStack), 'isPulsing', protoOf(WebStack).qa);
  defineProp(protoOf(WebStack), 'wayBack', protoOf(WebStack).hb);
  //endregion
  //region block: init
  Char$static_init_state = 1;
  Enum$Companion$instance = new Enum$Companion();
  Long$static_init_state = 1;
  properties_initialized_bitUtils_kt_i2bo3e = 1;
  Unit$instance = new Unit();
  ArrayList$static_init_state = 1;
  InternalHashMap$Companion$instance = new InternalHashMap$Companion();
  properties_initialized_primitives_kt_jle18u = 1;
  Regex$static_init_state = 1;
  RegexOption$static_init_state = 1;
  properties_initialized_stringJs_kt_nta8o4 = 1;
  AbstractList$Companion$instance = new AbstractList$Companion();
  AbstractMap$Companion$instance = new AbstractMap$Companion();
  AbstractSet$Companion$instance = new AbstractSet$Companion();
  EmptyIterator$instance = new EmptyIterator();
  EmptySequence$instance = new EmptySequence();
  IntRange$static_init_state = 1;
  IntProgression$Companion$instance = new IntProgression$Companion();
  TaskStack$Companion$instance = new TaskStack$Companion();
  TaskStack$static_init_state = 1;
  properties_initialized_TaskText_kt_dfwlrg = 1;
  WayBack$static_init_state = 1;
  lastId = 0;
  properties_initialized_Web_kt_ujaeyk = 1;
  //endregion
  //region block: eager init
  ToStringTable = makeToStringTable();
  VOID = void 0;
  //endregion
  //region block: exports
  function $jsExportAll$(_) {
    var com = _.com || (_.com = {});
    var icvisions = com.icvisions || (com.icvisions = {});
    var sidequest = icvisions.sidequest || (icvisions.sidequest = {});
    var web = sidequest.web || (sidequest.web = {});
    defineProp(web, 'timings', get_timings, VOID, true);
    defineProp(web, 'heartPath', get_heartPath, VOID, true);
    defineProp(web, 'heartViewSize', get_heartViewSize, VOID, true);
    defineProp(web, 'undoPath', get_undoPath, VOID, true);
    defineProp(web, 'undoViewSize', get_undoViewSize, VOID, true);
    defineProp(web, 'handlePath', get_handlePath, VOID, true);
    defineProp(web, 'handleViewSize', get_handleViewSize, VOID, true);
    web.WebStack = WebStack;
    web.WebTimings = WebTimings;
    web.heartbeatPath = heartbeatPath;
    web.setLook = setLook;
  }
  $jsExportAll$(_);
  //endregion
  return _;
}(typeof globalThis['SideQuest:rules'] === 'undefined' ? {} : globalThis['SideQuest:rules']);
